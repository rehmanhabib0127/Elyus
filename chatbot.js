/* ============================================================
   Elyus — Chatbot Widget
   ============================================================ */
(function () {
  'use strict';

  /* ── Conversation tree (trimmed) ─────────────────────────── */
  const flows = {

    start: {
      bot: ["Hey! 👋 What can I help you with?"],
      replies: [
        { label: '💰 Pricing',       next: 'pricing'  },
        { label: '⏱ Timeline',       next: 'timeline' },
        { label: '🛠 What you build', next: 'services' },
        { label: '📞 Book a call',   next: 'book'     },
      ]
    },

    pricing: {
      bot: ["Pricing depends on scope — a one-pager costs less than a full site or webshop. We give you a fixed quote after a quick call. What are you after?"],
      replies: [
        { label: 'One-page site',    next: 'price_one'    },
        { label: 'Business website', next: 'price_biz'    },
        { label: 'Webshop',          next: 'price_shop'   },
        { label: 'Custom build',     next: 'price_custom' },
      ]
    },
    price_one: {
      bot: ["A one-pager is a single, high-impact page — perfect for launches or personal brands. Fast to build, conversion-first by design."],
      cta: { label: 'Book a free call →', href: '#contact' },
      replies: [{ label: '← Back', next: 'pricing' }, { label: '🏠 Menu', next: 'start' }]
    },
    price_biz: {
      bot: ["A multi-page business site gives your brand a full home online — multiple pages, SEO foundations and lead capture built in from day one."],
      cta: { label: 'Book a free call →', href: '#contact' },
      replies: [{ label: '← Back', next: 'pricing' }, { label: '🏠 Menu', next: 'start' }]
    },
    price_shop: {
      bot: ["Webshop pricing depends on products, integrations and payment setup. Best scoped on a quick call so you get an accurate number."],
      cta: { label: 'Book a free call →', href: '#contact' },
      replies: [{ label: '← Back', next: 'pricing' }, { label: '🏠 Menu', next: 'start' }]
    },
    price_custom: {
      bot: ["Custom builds are scoped around your exact requirements — fixed price, no surprises. We work through the details on a call."],
      cta: { label: 'Book a free call →', href: '#contact' },
      replies: [{ label: '← Back', next: 'pricing' }, { label: '🏠 Menu', next: 'start' }]
    },

    timeline: {
      bot: ["Most sites launch in as little as 5 working days. Larger builds take longer — we always give you a realistic timeline upfront before anything starts."],
      replies: [
        { label: 'How does the process work?', next: 'process' },
        { label: '📞 Book a call',             next: 'book'    },
        { label: '🏠 Menu',                    next: 'start'   },
      ]
    },
    process: {
      bot: ["Four steps: Discover → Design → Build → Launch & grow. You always know what's happening next, and launch-ready sites can go live in as little as 5 days."],
      replies: [
        { label: '📞 Book a call', next: 'book'  },
        { label: '🏠 Menu',        next: 'start' },
      ]
    },

    services: {
      bot: ["We build conversion-focused websites — one-pagers, business sites, webshops, and custom builds. We also offer SEO, analytics and AI integrations on top."],
      replies: [
        { label: '💰 Pricing',     next: 'pricing' },
        { label: '📈 Growth & SEO', next: 'growth'  },
        { label: '📞 Book a call', next: 'book'    },
        { label: '🏠 Menu',        next: 'start'   },
      ]
    },

    growth: {
      bot: ["We offer SEO/AEO/GEO, conversion rate optimisation, analytics & reporting, and AI integrations — all to keep your site earning after launch."],
      replies: [
        { label: '📞 Book a call', next: 'book'  },
        { label: '🏠 Menu',        next: 'start' },
      ]
    },

    studio: {
      bot: ["Elyus is a small, senior studio — no hand-offs, no account managers. 100+ websites delivered, avg. performance score of 98. Clients typically make their investment back within weeks."],
      replies: [
        { label: 'See our work',   next: 'work'  },
        { label: '📞 Book a call', next: 'book'  },
        { label: '🏠 Menu',        next: 'start' },
      ]
    },
    work: {
      bot: ["We've helped 100+ brands turn clicks into customers — across e-commerce, service businesses, B2B, hospitality and more."],
      cta: { label: 'View Case Studies →', href: 'case-studies.html' },
      replies: [{ label: '🏠 Menu', next: 'start' }]
    },

    book: {
      bot: ["A strategy call is free, 15–20 minutes, and zero pressure — we'll map out exactly what your site needs. You can also reach us on WhatsApp. 👇"],
      cta:    { label: 'Book a strategy call →', href: '#contact'                   },
      ctaAlt: { label: 'WhatsApp →',             href: 'https://wa.me/14849006722' },
      replies: [{ label: '🏠 Menu', next: 'start' }]
    },

    fallback: {
      bot: ["I'm not sure I caught that — here's what I can help with:"],
      replies: [
        { label: '💰 Pricing',       next: 'pricing'  },
        { label: '⏱ Timeline',       next: 'timeline' },
        { label: '🛠 What we build',  next: 'services' },
        { label: '📞 Book a call',   next: 'book'     },
      ]
    },
  };

  /* ── Keyword matching ────────────────────────────────────── */
  function matchInput(raw) {
    const t = raw.toLowerCase();
    if (/pric|cost|how much|fee|charg|quote/.test(t))                    return 'pricing';
    if (/timeline|how long|fast|days|urgent|deadline|quick/.test(t))     return 'timeline';
    if (/process|how.*(work|do)|step/.test(t))                           return 'process';
    if (/seo|growth|analytic|traffic|convert|rank|search/.test(t))       return 'growth';
    if (/studio|team|about|who|founder|people/.test(t))                  return 'studio';
    if (/case stud|work|portfolio|example|client/.test(t))               return 'work';
    if (/book|call|contact|talk|meet|schedule|appointment/.test(t))      return 'book';
    if (/whatsapp|message|chat/.test(t))                                  return 'book';
    if (/shop|store|ecommerce|e-commerce|product/.test(t))               return 'price_shop';
    if (/build|service|website|site|web|design|develop|create/.test(t))  return 'services';
    if (/hi|hello|hey|hiya|sup/.test(t))                                  return 'start';
    return null;
  }

  /* ── Inject HTML ─────────────────────────────────────────── */
  document.body.insertAdjacentHTML('beforeend', `
    <div id="elyChatWidget" class="ely-collapsed">
      <button id="elyChatPill" type="button" aria-label="Open chat" aria-expanded="false">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/></svg>
        Chat with us
      </button>
      <div id="elyChatWindow" role="dialog" aria-label="Elyus chat">
        <div class="ely-header">
          <div class="ely-av">E</div>
          <div class="ely-hinfo">
            <div class="ely-hname">Elyus Assistant</div>
            <div class="ely-hstatus"><span class="ely-dot"></span>Online</div>
          </div>
          <button class="ely-close-btn" id="elyChatClose" aria-label="Close chat" type="button">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
        </div>
        <div class="ely-msgs" id="elyChatMsgs"></div>
        <div class="ely-footer">
          <div class="ely-chips-row" id="elyChatChips"></div>
          <div class="ely-input-row">
            <input id="elyChatInput" type="text" placeholder="Type a message…" autocomplete="off" maxlength="200" />
            <button id="elyChatSend" type="button" aria-label="Send">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  `);

  /* ── Refs ────────────────────────────────────────────────── */
  const widget   = document.getElementById('elyChatWidget');
  const chatWin  = document.getElementById('elyChatWindow');
  const pill     = document.getElementById('elyChatPill');
  const closeBtn = document.getElementById('elyChatClose');
  const msgsEl   = document.getElementById('elyChatMsgs');
  const chipsRow = document.getElementById('elyChatChips');
  const input    = document.getElementById('elyChatInput');
  const sendBtn  = document.getElementById('elyChatSend');

  /* ── Open / collapse ─────────────────────────────────────── */
  var started = false;
  function collapseChat() {
    widget.classList.add('ely-collapsed');
    pill.setAttribute('aria-expanded', 'false');
  }
  function expandChat() {
    widget.classList.remove('ely-collapsed');
    pill.setAttribute('aria-expanded', 'true');
    if (!started) {
      started = true;
      go('start');
    }
    setTimeout(function() { msgsEl.scrollTop = msgsEl.scrollHeight; }, 60);
    input.focus();
  }

  closeBtn.addEventListener('click', collapseChat);
  pill.addEventListener('click', expandChat);

  /* ── Send ────────────────────────────────────────────────── */
  function handleSend() {
    var text = input.value.trim();
    if (!text) return;
    addBubble(text, 'user');
    input.value = '';
    chipsRow.innerHTML = '';
    var key = matchInput(text);
    setTimeout(function() { go(key || 'fallback'); }, 400);
  }

  sendBtn.addEventListener('click', handleSend);
  input.addEventListener('keydown', function(e) {
    if (e.key === 'Enter') handleSend();
  });

  /* ── Bubbles ─────────────────────────────────────────────── */
  function addBubble(text, who) {
    var d = document.createElement('div');
    d.className = 'ely-bubble ely-' + who;
    d.innerHTML = text.replace(/\n/g, '<br>');
    msgsEl.appendChild(d);
    msgsEl.scrollTop = msgsEl.scrollHeight;
  }
  function showTyping() {
    var d = document.createElement('div');
    d.className = 'ely-bubble ely-bot ely-typing';
    d.id = 'elyTyping';
    d.innerHTML = '<span></span><span></span><span></span>';
    msgsEl.appendChild(d);
    msgsEl.scrollTop = msgsEl.scrollHeight;
  }
  function removeTyping() {
    var t = document.getElementById('elyTyping');
    if (t) t.remove();
  }

  /* ── Render chips & CTAs ─────────────────────────────────── */
  function renderFooter(node) {
    chipsRow.innerHTML = '';

    // CTA buttons
    if (node.cta) {
      var a = document.createElement('a');
      a.href = node.cta.href;
      a.className = 'ely-cta';
      a.textContent = node.cta.label;
      if (node.cta.href.startsWith('#')) a.addEventListener('click', collapseChat);
      chipsRow.appendChild(a);
    }
    if (node.ctaAlt) {
      var b = document.createElement('a');
      b.href = node.ctaAlt.href;
      b.className = 'ely-cta ely-cta-ghost';
      b.textContent = node.ctaAlt.label;
      b.target = '_blank';
      b.rel = 'noopener noreferrer';
      chipsRow.appendChild(b);
    }

    // Quick reply chips
    if (node.replies && node.replies.length) {
      var row = document.createElement('div');
      row.className = 'ely-chips';
      node.replies.forEach(function(r) {
        var btn = document.createElement('button');
        btn.className = 'ely-chip';
        btn.textContent = r.label;
        btn.type = 'button';
        btn.addEventListener('click', function() {
          addBubble(r.label, 'user');
          chipsRow.innerHTML = '';
          setTimeout(function() { go(r.next); }, 320);
        });
        row.appendChild(btn);
      });
      chipsRow.appendChild(row);
    }

    input.focus();
  }

  /* ── Navigate ────────────────────────────────────────────── */
  function go(nodeKey) {
    var node = flows[nodeKey];
    if (!node) return;
    var msgs = Array.isArray(node.bot) ? node.bot : [node.bot];
    chipsRow.innerHTML = '';
    showTyping();
    var delay = 0;
    msgs.forEach(function(msg, i) {
      delay += (i === 0) ? 650 : 820;
      (function(d, m, last) {
        setTimeout(function() {
          removeTyping();
          addBubble(m, 'bot');
          if (!last) showTyping();
          else renderFooter(node);
          msgsEl.scrollTop = msgsEl.scrollHeight;
        }, d);
      })(delay, msg, i === msgs.length - 1);
    });
  }

  /* ── Ready (starts collapsed until clicked) ──────────────── */

})();
