/* V5-MVP idle nudge (断点召回 · 页内停留提醒)
   When a visitor stays on the same step with no interaction, show a small dismissible card above the
   conversation composer: a step-specific hint, a "Continue" action that returns to the active card,
   and a contact line. It never covers the active card and never posts into the conversation record.
   Config would come from the server in production; ?nudge=10 shortens the idle time for demos. */
(() => {
  const CONFIG = {
    enabled: true,
    idleSeconds: 90,          // visible, interaction-free time on the same step before showing
    maxPerSession: 2,         // at most this many nudges per page session
    oncePerStep: true,        // a step that already showed (or was dismissed) never shows again
    supportEmail: 'support@credybara.example' // placeholder — replace with the real support mailbox
  };
  const q = new URLSearchParams(location.search).get('nudge');
  if (q && +q > 0) CONFIG.idleSeconds = +q;
  if (!CONFIG.enabled) return;

  // Copy per step (matches "Step n of 6"). One question, one action, no promises about approval.
  const COPY = {
    1: ['Still deciding?', 'Pick the purpose closest to yours. You can adjust the amount on the next card.'],
    2: ['Not sure what matters most?', '“Lowest total cost” is a good place to start. You can switch it on the comparison.'],
    3: ['Not sure about your credit?', 'Choose “Not sure” to keep going. This step doesn’t check your credit.'],
    4: ['Need help comparing?', 'A lower APR usually means a lower total cost. Select one or more examples to check real options.'],
    5: ['Almost there', 'Finish your details to check your options. Nothing is sent to providers until you confirm.'],
    6: ['Your options are waiting', 'Choose the providers you want to continue with. Estimates expire, so check them soon.']
  };

  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
  const step = () => (typeof S !== 'undefined' && S.step) || 1;
  const isBusy = () => (typeof busy !== 'undefined' && busy) || !!document.querySelector('dialog[open]');
  const track = (name, data = {}) => document.dispatchEvent(new CustomEvent('credy:track', {detail: {event: name, step_index: step(), ...data}}));

  let idle = 0, lastStep = step(), shown = 0, el = null;
  const seen = new Set();

  function reset() { idle = 0; }
  ['pointerdown', 'keydown', 'input', 'wheel', 'touchstart'].forEach(t => document.addEventListener(t, e => { if (!el?.contains(e.target)) reset(); }, {passive: true, capture: true}));
  document.getElementById('chat')?.addEventListener('scroll', reset, {passive: true});

  function hide(reason) {
    if (!el) return;
    track(reason === 'continue' ? 'nudge_continue' : 'nudge_dismiss', {reason});
    el.remove(); el = null; reset();
  }

  function show() {
    const n = step(), [title, text] = COPY[n] || COPY[1];
    seen.add(n); shown++;
    el = document.createElement('aside');
    el.className = 'nudge';
    el.setAttribute('role', 'status');
    el.setAttribute('aria-live', 'polite');
    el.innerHTML = `<svg class="av" width="32" height="32" aria-hidden="true"><use href="#bara"/></svg>
      <div class="nudge-body"><b>${esc(title)}</b><p>${esc(text)}</p>
        <div class="nudge-actions"><button class="btn primary" type="button" data-go>Continue</button>
          <span class="nudge-contact">Questions? <a href="mailto:${esc(CONFIG.supportEmail)}" data-contact>${esc(CONFIG.supportEmail)}</a></span></div></div>
      <button class="nudge-close" type="button" aria-label="Dismiss reminder" data-close>×</button>`;
    const composer = document.querySelector('.conversation-composer');
    composer.prepend(el);
    el.querySelector('[data-close]').addEventListener('click', () => hide('close'));
    el.querySelector('[data-contact]').addEventListener('click', () => track('nudge_contact'));
    el.querySelector('[data-go]').addEventListener('click', () => {
      const card = [...document.querySelectorAll('#chat [data-active=true]')].pop() || [...document.querySelectorAll('#chat .block')].pop();
      if (card && typeof scrollToEl === 'function') scrollToEl(card);
      hide('continue');
      setTimeout(() => card?.querySelector('button:not(:disabled),input:not(:disabled),select:not(:disabled),a[href]')?.focus({preventScroll: true}), 400);
    });
    el.addEventListener('keydown', e => { if (e.key === 'Escape') hide('escape'); });
    track('nudge_view', {idle_seconds: CONFIG.idleSeconds});
  }

  setInterval(() => {
    const n = step();
    if (n !== lastStep) { lastStep = n; reset(); if (el) { el.remove(); el = null; } }
    if (el || document.visibilityState !== 'visible' || isBusy()) { if (!el) reset(); return; }
    if (shown >= CONFIG.maxPerSession || (CONFIG.oncePerStep && seen.has(n))) return;
    if (++idle >= CONFIG.idleSeconds) show();
  }, 1000);

  window.CredybaraNudge = {config: CONFIG, show, hide};
})();
