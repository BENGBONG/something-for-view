/* V5-MVP email recall engine (断点召回 · 邮件).
   Pure functions so the same rules run in the server job and in tests:
   - evaluate(user, now, cfg): who is eligible, which segment/template, which step, when to send
   - render(cfg, templateId, stepIndex, vars): subject / preheader / text / html
   The sending job calls evaluate() every schedule.evaluate_every_minutes for users with an account and
   verified email, sends when status === 'due', and appends {sent_at, step_index, template_id} to user.emails_sent. */
(function(root, factory){
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.CredybaraRecall = factory();
})(globalThis, () => {
  const STAGE_LABELS = {
    none: 'the start', purpose: 'choosing a loan purpose', amount: 'choosing an amount', priority: 'choosing what matters most',
    credit: 'your credit range', example_compare: 'comparing examples', details: 'your details', review_consent: 'reviewing your permission',
    prequalified: 'your estimated options', apply_confirm: 'confirming your providers'
  };
  const HOUR = 36e5, DAY = 864e5;

  // ---- time zone helpers (no dependencies) ----
  function parts(ms, tz) {
    const f = new Intl.DateTimeFormat('en-US', {timeZone: tz, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit'});
    const o = Object.fromEntries(f.formatToParts(new Date(ms)).filter(p => p.type !== 'literal').map(p => [p.type, +p.value]));
    return {y: o.year, m: o.month, d: o.day, h: o.hour, mi: o.minute, s: o.second};
  }
  const offset = (ms, tz) => { const p = parts(ms, tz); return Date.UTC(p.y, p.m - 1, p.d, p.h, p.mi, p.s) - Math.floor(ms / 1000) * 1000; };
  function zoned(y, m, d, h, mi, tz) { // local wall time in tz -> UTC ms
    const guess = Date.UTC(y, m - 1, d, h, mi);
    let t = guess - offset(guess, tz);
    return guess - offset(t, tz);
  }
  const hm = s => s.split(':').map(Number);
  function localDayStart(ms, tz, addDays = 0) { const p = parts(ms, tz); const base = new Date(Date.UTC(p.y, p.m - 1, p.d + addDays)); return {y: base.getUTCFullYear(), m: base.getUTCMonth() + 1, d: base.getUTCDate()}; }
  function intoWindow(ms, tz, win) { // move ms into today's/next send window in tz
    const p = parts(ms, tz), [sh, sm] = hm(win.start), [eh, em] = hm(win.end), mins = p.h * 60 + p.mi;
    if (mins < sh * 60 + sm) return zoned(p.y, p.m, p.d, sh, sm, tz);
    if (mins >= eh * 60 + em) { const n = localDayStart(ms, tz, 1); return zoned(n.y, n.m, n.d, sh, sm, tz); }
    return ms;
  }

  function segmentFor(stage, cfg) { return cfg.segments.find(s => s.stages.includes(stage || 'none')) || null; }

  function exclusion(u, cfg) {
    const a = cfg.audience;
    if (!cfg.enabled) return 'recall_disabled';
    if (a.require_account && !u.user_id) return 'no_account';
    if (!u.email) return 'no_email';
    if (a.require_verified_email && !u.email_verified) return 'email_unverified';
    if (a.require_marketing_consent && !u.marketing_consent) return 'no_marketing_consent';
    const flags = {
      application_submitted: !!u.application_submitted_at, unsubscribed: !!u.unsubscribed, email_bounced: !!u.email_bounced,
      spam_complaint: !!u.spam_complaint, account_closed: u.account_status === 'closed', data_mode_mock: u.data_mode === 'mock'
    };
    for (const k of a.exclude_if) if (flags[k]) return k;
    if (u.state && a.excluded_states.includes(u.state)) return 'state_not_served';
    return null;
  }

  /* user: {user_id, email, email_verified, marketing_consent, unsubscribed, email_bounced, spam_complaint, account_status,
            data_mode, state, timezone, furthest_stage, last_activity_at, application_submitted_at, emails_sent:[{sent_at, step_index, template_id}]}
     returns {status: 'due'|'scheduled'|'done'|'excluded', reason?, segment?, template_id?, step_index?, send_at?} */
  function evaluate(u, now, cfg) {
    now = +new Date(now);
    const ex = exclusion(u, cfg);
    if (ex) return {status: 'excluded', reason: ex};
    const seg = segmentFor(u.furthest_stage, cfg);
    if (!seg) return {status: 'excluded', reason: 'no_segment'};
    const sc = cfg.schedule, tz = u.timezone || sc.default_timezone;
    const anchor = Date.parse(u.last_activity_at);
    if (!Number.isFinite(anchor)) return {status: 'excluded', reason: 'no_activity'};
    const sent = (u.emails_sent || []).map(e => ({...e, t: Date.parse(e.sent_at)})).sort((a, b) => a.t - b.t);
    const inSequence = sc.restart_on_new_activity ? sent.filter(e => e.t > anchor) : sent;
    const step = inSequence.length;
    const base = {segment: seg.id, template_id: seg.template, step_index: step};
    if (step >= sc.steps.length) return {status: 'done', reason: 'sequence_complete', ...base};

    const st = sc.steps[step], [h, mi] = hm(st.send_at), day = localDayStart(anchor, tz, st.day_offset);
    let target = zoned(day.y, day.m, day.d, h, mi, tz);
    if (st.min_delay_minutes) target = Math.max(target, anchor + st.min_delay_minutes * 6e4);
    if (step > 0) target = Math.max(target, inSequence[step - 1].t + sc.min_gap_hours * HOUR);
    if (sent.length) target = Math.max(target, sent[sent.length - 1].t + sc.min_gap_hours * HOUR);
    const weekly = sent.filter(e => e.t > Math.max(now, target) - 7 * DAY);
    if (weekly.length >= sc.max_per_week) target = Math.max(target, weekly[weekly.length - sc.max_per_week].t + 7 * DAY);
    target = intoWindow(target, tz, sc.send_window);
    if (target > anchor + sc.stop_after_days * DAY) return {status: 'done', reason: 'stop_after_days', ...base};
    return {status: now >= target ? 'due' : 'scheduled', ...base, send_at: new Date(target).toISOString()};
  }

  // Full planned timeline for a user who never comes back (used by the preview page and tests).
  function plan(u, cfg, horizonDays = 14) {
    const out = [], user = {...u, emails_sent: [...(u.emails_sent || [])]};
    let now = Date.parse(u.last_activity_at);
    for (let i = 0; i < 20; i++) {
      const r = evaluate(user, now, cfg);
      if (r.status === 'excluded' || r.status === 'done') { out.push(r); break; }
      const at = Date.parse(r.send_at);
      if (at > Date.parse(u.last_activity_at) + horizonDays * DAY) break;
      out.push({...r, status: 'sent'});
      user.emails_sent.push({sent_at: r.send_at, step_index: r.step_index, template_id: r.template_id});
      now = at;
    }
    return out;
  }

  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
  const fill = (s, v) => String(s).replace(/\{(\w+)\}/g, (m, k) => (k in v ? v[k] : m));
  const maskEmail = e => { const [a, d] = String(e || '').split('@'); return a && d ? `${a[0]}••••@${d}` : ''; };

  /* vars: {first_name, email, furthest_stage, unsubscribe_token} */
  function render(cfg, templateId, stepIndex, vars) {
    const t = cfg.templates[templateId];
    if (!t) throw Error('UNKNOWN_TEMPLATE');
    const L = cfg.links;
    const v0 = {first_name: vars.first_name || 'there', stage_label: STAGE_LABELS[vars.furthest_stage] || 'your application', template_id: templateId,
      step_number: stepIndex + 1, unsubscribe_token: vars.unsubscribe_token || 'TOKEN', support_email: cfg.support_email,
      company_address: cfg.company_address, email_masked: maskEmail(vars.email)};
    const url = p => L.base_url + fill(p, v0);
    const v = {...v0, resume_url: url(L.resume_path) + (L.resume_path.includes('?') ? '&' : '?') + fill(L.utm, v0),
      unsubscribe_url: url(L.unsubscribe_path), preferences_url: url(L.preferences_path)};
    const subject = fill(t.subjects[Math.min(stepIndex, t.subjects.length - 1)], v);
    const preheader = fill(t.preheader, v), heading = fill(t.heading, v), body = t.body.map(p => fill(p, v));
    const footer = cfg.footer.map(p => fill(p, v));
    const help = `Questions? Reply to this email or write to ${cfg.support_email}.`;
    const text = [heading, '', ...body.flatMap(p => [p, '']), `${t.cta_label}: ${v.resume_url}`, '', help, '', '— Bara at Credybara', '', ...footer,
      `Unsubscribe: ${v.unsubscribe_url}`, `Email preferences: ${v.preferences_url}`].join('\n');
    const html = `<!doctype html><html><body style="margin:0;background:#FBF7EF;font-family:'Plus Jakarta Sans',Arial,sans-serif;color:#1C2320">
<span style="display:none;max-height:0;overflow:hidden">${esc(preheader)}</span>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#FBF7EF;padding:24px 12px"><tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#FFFFFF;border:1px solid #E6DFD1;border-radius:20px">
<tr><td style="padding:24px 28px 0"><span style="font-weight:800;font-size:18px;color:#1F4D3A">Credybara</span></td></tr>
<tr><td style="padding:16px 28px 0"><h1 style="margin:0 0 12px;font-size:24px;line-height:1.25;color:#143327">${esc(heading)}</h1>
${body.map(p => `<p style="margin:0 0 12px;font-size:16px;line-height:1.5">${esc(p)}</p>`).join('')}
<p style="margin:20px 0 24px"><a href="${esc(v.resume_url)}" style="display:inline-block;background:#1F4D3A;color:#FFFFFF;text-decoration:none;font-weight:700;font-size:15px;padding:12px 22px;border-radius:999px">${esc(t.cta_label)}</a></p>
<p style="margin:0 0 24px;font-size:14px;line-height:1.5;color:#4A544F">Questions? Reply to this email or write to <a href="mailto:${esc(cfg.support_email)}" style="color:#2F6B52">${esc(cfg.support_email)}</a>.</p></td></tr>
<tr><td style="padding:16px 28px 24px;border-top:1px solid #E6DFD1;font-size:12px;line-height:1.6;color:#4A544F">
${footer.map(p => `<p style="margin:0 0 6px">${esc(p)}</p>`).join('')}
<p style="margin:8px 0 0"><a href="${esc(v.unsubscribe_url)}" style="color:#2F6B52">Unsubscribe</a> · <a href="${esc(v.preferences_url)}" style="color:#2F6B52">Email preferences</a></p></td></tr>
</table></td></tr></table></body></html>`;
    return {from: `${cfg.sender.from_name} <${cfg.sender.from_email}>`, reply_to: cfg.sender.reply_to, subject, preheader, text, html, resume_url: v.resume_url};
  }

  function validate(cfg) {
    const errs = [];
    if (!Array.isArray(cfg.schedule?.steps) || !cfg.schedule.steps.length) errs.push('schedule.steps required');
    (cfg.schedule?.steps || []).forEach((s, i) => { if (!(s.day_offset >= 0) || !/^\d{2}:\d{2}$/.test(s.send_at || '')) errs.push(`schedule.steps[${i}] invalid`); });
    for (const s of cfg.segments || []) if (!cfg.templates?.[s.template]) errs.push(`segment ${s.id}: template ${s.template} missing`);
    for (const [id, t] of Object.entries(cfg.templates || {})) for (const k of ['subjects', 'preheader', 'heading', 'body', 'cta_label']) if (!t[k]) errs.push(`template ${id}: ${k} missing`);
    if (!/^\d{2}:\d{2}$/.test(cfg.schedule?.send_window?.start || '') || !/^\d{2}:\d{2}$/.test(cfg.schedule?.send_window?.end || '')) errs.push('schedule.send_window invalid');
    return errs;
  }

  return {evaluate, plan, render, validate, segmentFor, STAGE_LABELS};
});
