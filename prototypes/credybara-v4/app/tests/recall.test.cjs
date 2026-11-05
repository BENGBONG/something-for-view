const test = require('node:test'), assert = require('node:assert');
const R = require('../recall-engine.js'), cfg = require('../recall-config.json');

// Dallas user active at 14:00 local on Tue 2026-11-03 (CST = UTC-6) and never returns.
const base = {user_id: 'u1', email: 'alex@example.com', email_verified: true, state: 'TX', timezone: 'America/Chicago',
  furthest_stage: 'details', last_activity_at: '2026-11-03T20:00:00Z', emails_sent: [], data_mode: 'live', account_status: 'active'};
const local = iso => new Date(iso).toLocaleString('en-US', {timeZone: 'America/Chicago', hourCycle: 'h23', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit'});

test('config is valid', () => { assert.deepEqual(R.validate(cfg), []); });

test('segments map furthest stage to templates', () => {
  assert.equal(R.segmentFor('none', cfg).template, 'start_reminder');
  assert.equal(R.segmentFor('credit', cfg).template, 'continue_reminder');
  assert.equal(R.segmentFor('review_consent', cfg).template, 'finish_details');
  assert.equal(R.segmentFor('prequalified', cfg).template, 'options_ready');
});

test('same-day email at 19:00 local, then D+1, D+3, D+7 at 10:00, then stop', () => {
  const p = R.plan(base, cfg);
  const sent = p.filter(x => x.status === 'sent').map(x => local(x.send_at));
  assert.deepEqual(sent, ['11/03, 19:00', '11/04, 10:00', '11/06, 10:00', '11/10, 10:00']);
  assert.equal(p[p.length - 1].reason, 'sequence_complete');
});

test('late activity skips today when min delay pushes past the send window', () => {
  const r = R.evaluate({...base, last_activity_at: '2026-11-04T01:30:00Z'}, '2026-11-04T01:31:00Z', cfg); // 19:30 local
  assert.equal(r.status, 'scheduled');
  assert.equal(local(r.send_at), '11/04, 09:00'); // 21:30 is outside 09:00–20:00 -> next morning window start
});

test('not due before send time, due after', () => {
  assert.equal(R.evaluate(base, '2026-11-03T23:00:00Z', cfg).status, 'scheduled'); // 17:00 local
  assert.equal(R.evaluate(base, '2026-11-04T01:05:00Z', cfg).status, 'due');       // 19:05 local
});

test('new activity restarts the sequence but keeps the minimum gap', () => {
  const u = {...base, emails_sent: [{sent_at: '2026-11-04T01:00:00Z', step_index: 0, template_id: 'finish_details'}], last_activity_at: '2026-11-04T15:00:00Z'};
  const r = R.evaluate(u, '2026-11-04T15:01:00Z', cfg);
  assert.equal(r.step_index, 0);
  assert.ok(Date.parse(r.send_at) >= Date.parse('2026-11-04T01:00:00Z') + cfg.schedule.min_gap_hours * 36e5);
});

test('exclusions stop all recall emails', () => {
  const cases = {application_submitted: {application_submitted_at: '2026-11-03T21:00:00Z'}, unsubscribed: {unsubscribed: true},
    email_bounced: {email_bounced: true}, email_unverified: {email_verified: false}, no_account: {user_id: null},
    state_not_served: {state: 'NY'}, data_mode_mock: {data_mode: 'mock'}, spam_complaint: {spam_complaint: true}};
  for (const [reason, patch] of Object.entries(cases)) assert.equal(R.evaluate({...base, ...patch}, '2026-11-04T01:05:00Z', cfg).reason, reason);
});

test('disabled config sends nothing', () => {
  assert.equal(R.evaluate(base, '2026-11-04T01:05:00Z', {...cfg, enabled: false}).reason, 'recall_disabled');
});

test('render fills placeholders, includes unsubscribe and support email, no unfilled braces', () => {
  for (const id of Object.keys(cfg.templates)) for (let s = 0; s < 4; s++) {
    const m = R.render(cfg, id, s, {first_name: 'Alex', email: 'alex@example.com', furthest_stage: 'credit', unsubscribe_token: 't1'});
    assert.ok(!/\{\w+\}/.test(m.subject + m.text + m.html), `${id} step ${s} has unfilled placeholder`);
    assert.match(m.text, /Unsubscribe: https:\/\/credybara\.example\/email\/unsubscribe\?token=t1/);
    assert.match(m.html, /support@credybara\.example/);
    assert.match(m.text, /a••••@example\.com/);
    assert.ok(!/approved|guarantee(d)? approval/i.test(m.subject), 'subjects must not promise approval');
  }
});
