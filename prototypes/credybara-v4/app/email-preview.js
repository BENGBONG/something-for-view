(async () => {
  const R = window.CredybaraRecall, $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
  let cfg;
  try { cfg = await (await fetch('recall-config.json', {cache: 'no-store'})).json(); }
  catch (e) { $('err').hidden = false; $('err').textContent = '无法读取 recall-config.json。请运行 node mock-server.cjs 后从 http://127.0.0.1:5185/email-preview.html 打开。'; return; }
  const errs = R.validate(cfg);
  if (errs.length) { $('err').hidden = false; $('err').textContent = '配置错误：' + errs.join('；'); }
  const tz = cfg.schedule.default_timezone;
  const stages = [...new Set(cfg.segments.flatMap(s => s.stages))];
  $('stage').innerHTML = stages.map(s => `<option value="${s}">${s} · ${esc(R.STAGE_LABELS[s] || '')}（${cfg.segments.find(g => g.stages.includes(s)).id}）</option>`).join('');
  $('stage').value = 'details';
  $('step').innerHTML = cfg.schedule.steps.map((s, i) => `<option value="${i}">第 ${i + 1} 封 · D+${s.day_offset} ${s.send_at}</option>`).join('');
  const local = iso => new Date(iso).toLocaleString('zh-CN', {timeZone: tz, month: '2-digit', day: '2-digit', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23'});
  function toUtc(v) { // datetime-local in tz -> ISO
    const [d, t] = v.split('T'), [y, m, dd] = d.split('-').map(Number), [h, mi] = t.split(':').map(Number);
    const guess = Date.UTC(y, m - 1, dd, h, mi);
    const off = ms => { const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', {timeZone: tz, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit'}).formatToParts(new Date(ms)).filter(x => x.type !== 'literal').map(x => [x.type, +x.value])); return Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute) - ms; };
    return new Date(guess - off(guess - off(guess))).toISOString();
  }
  const a = cfg.audience, sc = cfg.schedule;
  $('rules').innerHTML = `<b>必须：</b>${a.require_account ? '已注册账户' : ''}${a.require_verified_email ? '、邮箱已验证' : ''}${a.require_marketing_consent ? '、已勾选营销邮件同意' : '（营销同意：按退订口径，待法务确认）'}<br>
    <b>排除：</b>${a.exclude_if.join('、')}；不服务州 ${a.excluded_states.join('/')}<br>
    <b>节奏：</b>${sc.steps.map(s => `D+${s.day_offset} ${s.send_at}${s.min_delay_minutes ? `（距最后活跃≥${s.min_delay_minutes} 分钟）` : ''}`).join(' → ')}<br>
    <b>频控：</b>两封间隔 ≥ ${sc.min_gap_hours} 小时；7 天内 ≤ ${sc.max_per_week} 封；发送时段 ${sc.send_window.start}–${sc.send_window.end}（用户时区，默认 ${tz}）；最后活跃 ${sc.stop_after_days} 天后停止；${sc.restart_on_new_activity ? '用户再次活跃后重新开始序列' : '不重新开始'}<br>
    <b>评估：</b>每 ${sc.evaluate_every_minutes} 分钟`;
  function draw() {
    const user = {user_id: 'demo', email: 'alex@example.com', email_verified: true, state: 'TX', timezone: tz, data_mode: 'live', account_status: 'active',
      furthest_stage: $('stage').value, last_activity_at: toUtc($('last').value), emails_sent: []};
    const p = R.plan(user, cfg);
    $('plan').innerHTML = p.filter(x => x.status === 'sent').map(x => `<tr><td>${x.step_index + 1}</td><td>${local(x.send_at)}</td><td>${x.template_id}</td></tr>`).join('');
    const end = p[p.length - 1];
    $('planEnd').textContent = end && end.status !== 'sent' ? `之后：${end.reason}` : '';
    const seg = R.segmentFor(user.furthest_stage, cfg), step = +$('step').value;
    const m = R.render(cfg, seg.template, step, {first_name: $('first').value || 'there', email: user.email, furthest_stage: user.furthest_stage, unsubscribe_token: 'demo-token'});
    $('meta').innerHTML = `<div><b>发件人</b>${esc(m.from)}</div><div><b>回复到</b>${esc(m.reply_to)}</div><div><b>主题</b><strong>${esc(m.subject)}</strong></div><div><b>预览文字</b>${esc(m.preheader)}</div><div><b>模板</b>${seg.template} · 分群 ${seg.id}</div>`;
    $('html').srcdoc = m.html; $('text').textContent = m.text;
  }
  ['stage', 'first', 'last', 'step'].forEach(id => $(id).addEventListener('input', draw));
  document.querySelectorAll('.tabs button').forEach(b => b.addEventListener('click', () => {
    document.querySelectorAll('.tabs button').forEach(x => x.setAttribute('aria-pressed', x === b));
    $('html').hidden = b.dataset.v !== 'html'; $('text').hidden = b.dataset.v !== 'text';
  }));
  draw();
})();
