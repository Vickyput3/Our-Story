// ==========================================
// For My Lado - script.js
// ==========================================

(() => {
  'use strict';

  // --------------------------
  // Memory data
  // --------------------------
  const memories = {
    hug: {
      label: 'a warm hug',
      title: '"Thodi der aur ruku..."',
      body: [
        'Jab tumne mujhe drop karte waqt pucha ki "thodi der aur ruku", main sach mein bohot khush ho gaya tha — bas yahi soch kar ki finally tumhe ache se hug karne ko milega.',
        'Aur jab maine tumhe gale lagaya, woh itna soft, warm aur comforting feel hua ki andar se bohot saari feelings aa gayi. Uss ek hug mein itna sukoon tha jaise sab kuch theek ho.'
      ]
    },
    firstkiss: {
      label: 'a flashback',
      title: 'The theatre wala first kiss',
      body: [
        'Uss pal jab hum itne kareeb the, mujhe humare purane din aur woh theatre wala first kiss yaad aa gaya. Ekdum se saari purani yaadein fresh ho gayi.',
        'Uske baad bas mann kar raha tha ki waqt wahi ruk jaye. Kuch moments itne special hote hain ki woh hamesha dil mein reh jaate hain — bilkul waise hi.'
      ]
    },
    closeness: {
      label: 'trust & closeness',
      title: 'The moment that felt like heaven',
      body: [
        'Jab tumne khud mujhe guide kiya aur bataya ki tumhe kaisa feel hota hai, uss waqt jo closeness aur trust humare beech tha, woh mere liye sabse special tha.',
        'Mujhe sabse zyada khushi tab hui jab tumne bola ki tum bhi feel karna chahti ho. Woh trust, woh comfort — mere liye sab kuch tha. Uss waqt sach mein heaven jaisa laga.'
      ]
    },
    after: {
      label: 'softest part',
      title: '"Apne baby ki tarah pyaar karo"',
      body: [
        'Jab tumne bola ki mujhe apne baby ki tarah pyaar karo aur mujhe bohot saare kisses chahiye, woh mere liye sabse best moment tha.',
        'Uss waqt jab maine tumhe pyaar kiya, tab mujhe sabse zyada feelings aayi thi. Tumhari woh baat mere dil mein ghar kar gayi — aur tab se tum meri chhoti si baccha ho.'
      ]
    },
    day: {
      label: 'a day to keep',
      title: 'Kitten, scooty, Angry Potato & us',
      body: [
        'Woh din — subah ki tension, phir kitten ke saath tumhari masoom si khushi, scooty par tumhe paas rakhna, Angry Potato mein saath baith kar khana... har chhota pal perfect tha.',
        'Tumhare haathon se khana, bina fikr ke saath hasna, walk par jaana — dil kar raha tha waqt tham jaye. Woh din main zindagi bhar save karke rakhunga.'
      ]
    },
    notes: {
      label: 'our favourite',
      title: 'Sharing notes about our feelings',
      body: [
        'Humara favourite moment — ek dusre ko apni feelings likh kar bhejna. Jab words dil se nikalte hain aur seedha dil tak pahunchte hain.',
        'Yeh website bhi bas wahi hai: ek chhota sa note, jisme meri saari feelings tumhare liye rakhi hain. Kyunki tumhe samajhna mere liye sukoon hai.'
      ]
    }
  };

  // --------------------------
  // Letters / replies data
  // --------------------------
  const letters = {
    seen: {
      to: 'To my Lado,',
      title: 'You feel it too',
      sign: '— tumhara Dodo ♡',
      body: [
        'Jab tumne likha ki exam hall mein tum mujhe dekh rahi thi aur bas meri ek smile ka wait kar rahi thi — woh padh kar dil sach mein bhar aaya. Sach kahun, mera dhyaan bhi tum par hi tha. Tumhari ek jhalak bhi mere din ko theek kar deti hai.',
        'Jo tumne kaha ki mere saath tum tension-free feel karti ho, ki "mai hu na" sun kar nishchint ho jaati ho — woh mere liye sabse badi baat hai. Main hamesha chahta hoon ki tum mere paas safe feel karo.',
        'Tumhari feelings kabhi "zyada" nahi hoti, Lado. Exam ke baad wali woh closeness, woh hug na chhodne wali feeling — main bhi wahi mehsoos karta tha. Aur haan, agle part ka wait mujhe bhi rahega... par tumhare har word ka jawab yahin hai.'
      ]
    },
    overwhelmed: {
      to: 'Meri pyaari Lado,',
      title: 'My heart is full',
      sign: '— hamesha tumhara, Dodo ♡',
      body: [
        'Tumhara "overwhelmed" wala message padh ke mera dil bhi hawa mein udne laga tha. Aur yeh baat yaad rakhna — mera har reaction real tha. Tumhe khush karne ke liye kabhi fake nahi karunga, promise.',
        'Tum meri smile, meri aankhon, mere baalon ki tareef karti ho aur main shy ho jaata hoon... par sach yeh hai ki tum bhi mere liye kabhi normal nahi ho sakti. Har din aur zyada special, aur zyada khoobsurat lagti ho.',
        'Hath pakadne wali baat dil ko lagi. Main samajhta hoon. Aage se main khud aage badh kar tumhara haath pakdunga — har situation mein. Aur tumhari koi bhi baat mere liye chhoti nahi hai. Main sununga bhi, yaad bhi rakhunga, aur uska dhyaan bhi rakhunga.'
      ]
    },
    baccha: {
      to: 'Mere chhote se bacche,',
      title: 'Mera baccha, sirf mera',
      sign: '— tumhara Dodo 🫂',
      body: [
        'Theek hai, aaj se sirf "baccha" hi bolunga. Aur haan, brush karte karte hug ka invitation mil gaya hai toh ab roz subah ready rehna — main bilkul nahi chhodne wala.',
        'Mood swings ki bilkul tension mat lo. Mujhe tum har mood mein pasand ho — pyaar wala ho ya gussa wala. Challenge accepted bhi hai: tum jitna pyaar dogi, main kabhi thakunga nahi, balki aur maangunga.',
        'Aur yeh "durr chale jaoge, mera kya hoga" wali baat dil se nikaal do. Main kahin nahi ja raha. Distance ho ya kuch bhi ho, mera dil, mera time aur meri poori duniya tumhare paas hi hai. Tum bas apni baatein share karti rehna — baaki ki 99% bhi.'
      ]
    },
    safe: {
      to: 'Meri Lado,',
      title: 'You can tell me everything',
      sign: '— Dodo, jo hamesha sunega ♡',
      body: [
        'Tumne pucha ki mujhe tumhe samajhna kyun accha lagta hai? Kyunki yeh effort nahi lagta, sukoon milta hai. Tumhare saamne khud ko express karna special lagta hai kyunki pata hota hai tum bina judge kiye sunogi.',
        'Aur tum bhi mujhe kabhi judge mat karna, bas puchte rehna — main batata rahunga. Tumhari overthinking, tumhare doubts, tumhari chhoti chhoti baatein — sab share karo. Mujhe sunna hai, samajhna hai, aur tumhe feel karwana hai ki tum akeli nahi ho.',
        'Jo tumne bindi aur khule baalon wali baat boli na... main kabhi usse "used to" nahi ho sakta. Tum hamesha mujhe waise hi khoobsurat lagogi. Meri nazar nahi hategi, meri smile nahi rukegi. Tum mere liye kabhi normal nahi ho sakti. Aur tumhara woh "1% baatein" wala message? Mujhe baaki 99% bhi chahiye.'
      ]
    },
    hurt: {
      to: 'Lado,',
      title: 'I\'m sorry, truly',
      sign: '— tumhara Dodo, jo seekh raha hai ❤️',
      body: [
        'Tumne sahi pucha — "pyaar tha toh aisa kyun kiya?" Iska jawab main excuses se nahi dunga. Sach yeh hai ki pyaar tha, par mujhe jatana aur sambhalna nahi aata tha. Main defensive ho jaata tha, chup ho jaata tha, aur tumhe lagta tha mujhe farq nahi padta. Farq padta tha, par maine dikhaya nahi — aur yeh meri galti thi.',
        'Dentist wali baat, late replies, tumhare messages miss karna, ya tumhare mood ko na samajhna — in sab mein tumhari feelings hurt hui. Mere "normal ho jayega" wale attitude ne tumhe aur hurt kiya. "Sorry" sirf shabd nahi rehna chahiye, isliye main apne actions se better karne ki koshish karunga.',
        'Jab tum pareshan thi aur maine tumhara space nahi diya, baar baar call kiya, ya bina samjhe react kiya — woh bhi galat tha. Tumhari feelings meri zimmedari hain, bojh nahi. Mujhe tumhe sunna chahiye tha, samajhna chahiye tha.'
      ]
    },
    deepbond: {
      to: 'Meri Lado,',
      title: 'You were never "too much"',
      sign: '— Dodo, jo tumhe poora sunna chahta hai ♡',
      body: [
        'Tumne likha ki tum dheere dheere kam share karne lagi, kyunki tumhe laga pata nahi kitna bolna hai. Yeh padh kar sabse zyada dukh hua. Tumhe kabhi apni baatein chhoti nahi karni chahiye thi. Tumhara haq mujh par poora hai.',
        'Tumne kaha tum "bare minimum" mein khush ho jaati thi... Lado, tum bare minimum deserve nahi karti. Tum poora pyaar, poori care, aur poori respect deserve karti ho. Jo tumne apni feelings ko neglect kiya, woh tumhari galti nahi thi — woh meri kami thi.',
        'Aage se tumhe kabhi yeh nahi sochna padega ki kitna bolna hai. Tum poori ho, tumhari baatein poori hain. Mujhe tumhari 100% baatein sunni hain — har detail ke saath.'
      ]
    },
    trust: {
      to: 'Meri Johari,',
      title: 'You are my johari',
      sign: '— tumhara Dodo, jo mehnat karega ❤️',
      body: [
        'Tumne mujhe "johari" kaha, sabse kimti cheez kaha, aur mujh par itna bharosa kiya — yeh mere liye bohot badi baat hai. Jab koi itna sab hone ke baad bhi tumhare potential par trust kare, toh dil khud hi behtar banna chahta hai.',
        'Paison wali baat par tumne sahi samjhaya. Health aur zaroori cheezon ke liye khud ko rokna nahi chahiye. Main overthink karta hoon, par tumhari baat mere liye matter karti hai. Aur tumhara farq padna hi proof hai ki humara bond real hai.',
        'Mujhe yaad hai tumne kaha tha "main apne actions se dikhaunga" — aur tumne bhi mujhe better banne ka yakeen dilaya. Tumhara trust meri zimmedari hai. Main usse halka nahi lunga.'
      ]
    },
    notlove: {
      to: 'Lado,',
      title: 'It was love, even when I failed to show it',
      sign: '— Dodo, dil se',
      body: [
        'Jab tumne kaha "this is not love, bas attachment hai" — woh baat bohot chubhi, par main tumhe galat nahi bolunga. Tumne woh isliye mehsoos kiya kyunki maine tumhe waise feel nahi karwaya jaise tum deserve karti thi. Tumhara dard real tha.',
        'Periods, mood swings, hints, chhoti chhoti baatein — mujhe zyada samajhdaar aur present hona chahiye tha. Tumhe baar baar samjhana na pade, yeh meri responsibility thi. Agar tumhe laga main normal ho jaata hoon jab tum khush nahi hoti, toh woh meri failure thi.',
        'Par ek baat sach hai: mera pyaar fake nahi tha. Haan, main kamzor tha use express karne mein, dar aur overthinking mein ulajh jaata tha. Tumne jo "force-full love" nahi chaha, woh bilkul sahi tha. Tumhe effortless care milni chahiye thi. Uski kami ke liye main dil se maafi chahta hoon.'
      ]
    },
    future: {
      to: 'Meri Lado,',
      title: 'When the future feels heavy',
      sign: '— tumhare saath, Dodo ♡',
      body: [
        'Jab tum future, religion aur babaji ko lekar pareshan hoti ho, main samajhta hoon woh darr kitna real hota hai. Tum par itna pressure mat daalo. Babaji dil ki baat samajhte hain. Jab mann shant hoga, connection bhi wapas aa jayega.',
        'Haan, raasta abhi clear nahi dikhta. Par iska matlab yeh nahi ki hum delulu mein hain. Kabhi kabhi bas aaj ko pyaar se jeena hi sahi hota hai. Jab waqt aayega, hum milkar sochenge — bina try kiye haar nahi maanenge.',
        'Aur please yeh mat sochna ki "kaash hum mile hi na hote". Tumse milna meri zindagi ki sabse khoobsurat cheez hai. Tumhara saath mera choice hai, aur iska mujhe koi regret nahi. "Mera baccha, meri Lado" — yeh sirf words nahi the, meri feeling thi.'
      ]
    },
    goodbye: {
      to: 'Meri Sachleen, meri Lado,',
      title: 'Always your Dodo',
      sign: '— hamesha tumhara, Dodo ❤️',
      body: [
        'Tumne kaha "apko nahi chhoda hai maine, humne mutually end kiya hai" — aur main is baat ki izzat karta hoon. Tumhari koshish, tumhara pyaar, tumhari himmat, aur tumhari sachchai sab dikhti hai. Mujhe koi shikayat nahi hai. Bas dil mein ek khali jagah hai jahan tumhari yaadein hain.',
        'Tumne jo bhi kaha — khana skip nahi karunga, sketching nahi chhodunga, padhai mein poori jaan lagaunga, khud ka khayal rakhunga — main yaad rakhunga. Tumhare andar ki uss masoom si Laado ko hamesha zinda rakhna.',
        'Jab tumne numb hokar bhi mujhe toot-te dekh kar apni baat chhupa li, woh tumhari care dikhaata hai. Par tumhe kabhi apna dard dabana nahi chahiye tha. Aaj bhi kahin na kahin, ek insaan hamesha tumhare liye dua karega. Tum khush raho, apne sapne poore karo. Goodbye bina guilt ke, bina bojh ke. I love you — hamesha.'
      ]
    }
  };

  // --------------------------
  // "Open when" notes
  // --------------------------
  const openWhen = {
    miss: {
      label: 'When you miss me',
      text: 'Aankhein band karo aur yaad karo — main wahi hoon, tumhari har call, har message, har chhoti si yaad mein. Tum mujhe jitna miss karti ho, main usse kahin zyada karta hoon. Aur haan... brush karte waqt hug pending hai. 🤍'
    },
    overthink: {
      label: 'When you overthink',
      text: 'Meri Lado, tumhe itna sochne ki zaroorat nahi hai. Tumhari feelings valid hain, tumhari baatein important hain, aur tum mere liye kabhi "too much" nahi ho. Jo bhi mann mein ho, mujhe bhej dena — main hoon na.'
    },
    sad: {
      label: 'When you feel sad',
      text: 'Idhar aao, ek virtual hug lo. Tum meri chhoti si baccha ho, aur tumhe udaas dekhna mujhe bilkul accha nahi lagta. Sab theek ho jayega. Tab tak, main tumhara haath pakad ke baitha hoon — chhodunga nahi.'
    },
    smile: {
      label: 'When you need a smile',
      text: 'Yaad hai tum bindi laga kar aur baal khol kar aati thi aur main dekhta hi reh jaata tha? Tum aaj bhi waise hi khoobsurat ho. Aur tumhari smile... uff. Bas ek baar muskura do, meri Lado. Tumhari smile mera favourite view hai.'
    }
  };
  // --------------------------
  // DOM helpers
  // --------------------------
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  // --------------------------
  // Nav
  // --------------------------
  function initNav() {
    const nav = $('#nav');
    const toggle = $('#navToggle');
    const linksWrap = $('#navLinks');
    const links = $$('#navLinks a');

    function setOpen(open) {
      toggle.classList.toggle('active', open);
      linksWrap.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      document.body.classList.toggle('nav-open', open);
    }

    toggle.addEventListener('click', () => {
      setOpen(!toggle.classList.contains('active'));
    });

    links.forEach((a) => {
      a.addEventListener('click', () => setOpen(false));
    });

    // Close on outside click
    document.addEventListener('click', (e) => {
      if (!linksWrap.classList.contains('open')) return;
      if (nav.contains(e.target)) return;
      setOpen(false);
    });

    // Close on Escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') setOpen(false);
    });

    // Scroll shadow
    const onScroll = () => {
      nav.classList.toggle('scrolled', window.scrollY > 10);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // Reset menu state on resize to desktop
    let resizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        if (window.innerWidth > 860) setOpen(false);
      }, 100);
    });
  }

  // --------------------------
  // Memories
  // --------------------------
  function initMemories() {
    const buttons = $$('.memory[data-memory]');
    const label = $('#memoryLabel');
    const title = $('#memoryTitle');
    const body = $('#memoryBody');
    const panel = $('#memoryPanel');

    function render(key) {
      const m = memories[key];
      if (!m) return;

      buttons.forEach((b) => {
        const isActive = b.dataset.memory === key;
        b.classList.toggle('active', isActive);
        b.setAttribute('aria-pressed', String(isActive));
      });

      // gentle fade
      panel.classList.remove('swap');
      // force reflow
      void panel.offsetWidth;
      panel.classList.add('swap');

      label.textContent = m.label;
      title.textContent = m.title;
      body.innerHTML = m.body.map((p) => `<p>${escapeHtml(p)}</p>`).join('');
    }

    buttons.forEach((btn) => {
      btn.setAttribute('aria-pressed', btn.classList.contains('active') ? 'true' : 'false');
      btn.addEventListener('click', () => render(btn.dataset.memory));
    });
  }

  // --------------------------
  // Letters
  // --------------------------
  function initLetters() {
    const tabs = $$('.letter-tab[data-letter]');
    const to = $('#letterTo');
    const title = $('#letterTitle');
    const body = $('#letterBody');
    const sign = $('#letterSign');
    const paper = $('#letterPaper');

    function render(key) {
      const l = letters[key];
      if (!l) return;

      tabs.forEach((t) => {
        const isActive = t.dataset.letter === key;
        t.classList.toggle('active', isActive);
        t.setAttribute('aria-selected', String(isActive));
      });

      paper.classList.remove('swap');
      void paper.offsetWidth;
      paper.classList.add('swap');

      to.textContent = l.to;
      title.textContent = l.title;
      sign.textContent = l.sign;
      body.innerHTML = l.body.map((p) => `<p>${escapeHtml(p)}</p>`).join('');
    }

    tabs.forEach((tab) => {
      tab.setAttribute('role', 'tab');
      tab.setAttribute('aria-selected', tab.classList.contains('active') ? 'true' : 'false');
      tab.addEventListener('click', () => render(tab.dataset.letter));
    });
  }

  // --------------------------
  // Open when
  // --------------------------
  function initOpenWhen() {
    const cards = $$('.ow-card[data-ow]');
    const label = $('#owLabel');
    const text = $('#owText');
    const note = $('#owNote');

    function render(key) {
      const item = openWhen[key];
      if (!item) return;

      cards.forEach((c) => c.classList.toggle('active', c.dataset.ow === key));

      note.classList.remove('swap');
      void note.offsetWidth;
      note.classList.add('swap');

      label.textContent = item.label;
      text.textContent = item.text;
    }

    cards.forEach((card) => {
      card.addEventListener('click', () => render(card.dataset.ow));
    });
  }

  // --------------------------
  // Hug button
  // --------------------------
  function initHug() {
    const btn = $('#hugBtn');
    const msg = $('#hugMessage');
    if (!btn || !msg) return;

    const messages = [
      'A warm, tight hug just for you, meri baccha. 🤍',
      'Come here... *hugggg*. Main yahin hoon, hamesha.',
      'Ek aur hug — kyunki ek se mann thodi bharta hai.',
      'This one is a long, soft, "sab theek hai" wala hug.',
      'Tum meri Lado ho. Yeh hug hamesha tumhara hai. ♡'
    ];
    let i = 0;

    btn.addEventListener('click', () => {
      msg.textContent = messages[i % messages.length];
      i += 1;
      msg.classList.remove('show');
      void msg.offsetWidth;
      msg.classList.add('show');
      burstHearts();
    });
  }

  // --------------------------
  // Floating hearts
  // --------------------------
  function initFloatingHearts() {
    const container = $('#hearts');
    if (!container) return;

    // Respect reduced motion
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reduce.matches) return;

    const symbols = ['♡', '♥', '♡', '❥', '♡'];
    const maxHearts = 14;

    function spawn() {
      if (document.hidden) return;
      if (container.children.length > maxHearts) return;

      const el = document.createElement('span');
      el.className = 'float-heart';
      el.textContent = symbols[Math.floor(Math.random() * symbols.length)];

      const size = 12 + Math.random() * 16;
      const left = Math.random() * 100;
      const duration = 14 + Math.random() * 14;
      const drift = (Math.random() - 0.5) * 80;
      const rot = (Math.random() - 0.5) * 60;

      el.style.left = left + 'vw';
      el.style.fontSize = size + 'px';
      el.style.animationDuration = duration + 's';
      el.style.setProperty('--drift', drift + 'px');
      el.style.setProperty('--rot', rot + 'deg');

      container.appendChild(el);

      setTimeout(() => {
        el.remove();
      }, duration * 1000);
    }

    // Seed a few
    for (let k = 0; k < 5; k++) {
      setTimeout(spawn, k * 900);
    }
    setInterval(spawn, 2200);
  }

  function burstHearts() {
    const container = $('#hearts');
    if (!container) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reduce.matches) return;

    const symbols = ['♥', '♡', '♥', '♡', '♥'];
    for (let i = 0; i < 8; i++) {
      const el = document.createElement('span');
      el.className = 'float-heart burst';
      el.textContent = symbols[i % symbols.length];
      const size = 14 + Math.random() * 18;
      const left = 35 + Math.random() * 30;
      const duration = 5 + Math.random() * 4;
      const drift = (Math.random() - 0.5) * 120;
      const rot = (Math.random() - 0.5) * 80;
      el.style.left = left + 'vw';
      el.style.fontSize = size + 'px';
      el.style.animationDuration = duration + 's';
      el.style.setProperty('--drift', drift + 'px');
      el.style.setProperty('--rot', rot + 'deg');
      container.appendChild(el);
      setTimeout(() => el.remove(), duration * 1000);
    }
  }

  // --------------------------
  // Reveal on scroll
  // --------------------------
  function initReveal() {
    const items = $$('.reveal');
    if (!items.length) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reduce.matches) {
      items.forEach((el) => el.classList.add('visible'));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    items.forEach((el) => observer.observe(el));
  }

  // --------------------------
  // Utility
  // --------------------------
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  // --------------------------
  // Init
  // --------------------------
  function init() {
    initNav();
    initMemories();
    initLetters();
    initOpenWhen();
    initHug();
    initFloatingHearts();
    initReveal();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
