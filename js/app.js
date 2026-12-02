/**
 * MailMesh - Main Application Logic
 * Implements: Real SVG Icons, Dual Role Portals (Academic & Student Laptop),
 * Clear-on-Click Starter Text, Unmistakable Action Feedback & Error Tolerance with Undo.
 * Author: Aliza
 */

(function () {
  'use strict';

  // --- SVG ICON GENERATOR ---
  // A11y fix (reported after D6 merge): every icon here is decorative - it
  // always sits next to its own text label (a button's <span>, a chip's
  // status text). Without aria-hidden, some screen readers announce an
  // unlabelled <svg> as a bare "graphic" before the real label, which is
  // exactly the kind of noise that made NVDA users miss the actual status
  // text next to it. aria-hidden="true" on every icon below removes that
  // noise; the visible text next to each one still carries full meaning.
  const ICONS = {
    mail: `<svg class="svg-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>`,
    mailOpen: `<svg class="svg-icon svg-icon-sm" viewBox="0 0 24 24" aria-hidden="true" focusable="false" style="stroke: var(--lilac-text);"><path d="M21.2 8.4c.5.38.8.97.8 1.6v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V10a2 2 0 0 1 .8-1.6l8-6a2 2 0 0 1 2.4 0l8 6z"></path><path d="m22 10-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 10"></path></svg>`,
    faq: `<svg class="svg-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="10"></circle><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>`,
    check: `<svg class="svg-icon svg-icon-sm" viewBox="0 0 24 24" aria-hidden="true" focusable="false" style="stroke: currentColor;"><polyline points="20 6 9 17 4 12"></polyline></svg>`,
    cross: `<svg class="svg-icon svg-icon-sm" viewBox="0 0 24 24" aria-hidden="true" focusable="false" style="stroke: currentColor;"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>`,
    clock: `<svg class="svg-icon svg-icon-sm" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>`,
    circleDot: `<svg class="svg-icon svg-icon-sm" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="8"></circle></svg>`,
    undo: `<svg class="svg-icon svg-icon-sm" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M3 7v6h6"></path><path d="M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13"></path></svg>`,
    back: `<svg class="svg-icon svg-icon-sm" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>`,
    send: `<svg class="svg-icon svg-icon-sm" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>`,
    user: `<svg class="svg-icon svg-icon-sm" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>`,
    plus: `<svg class="svg-icon svg-icon-sm" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 5v14M5 12h14"></path></svg>`,
    clear: `<svg class="svg-icon svg-icon-sm" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M18 6 6 18M6 6l12 12"></path></svg>`
  };

  // --- REPEATED-QUESTION GROUPS (three groups of similar emails) ---
  function makeFaqGroups() {
    return [
      {
        id: 'reg',
        topic: 'When does registration open for Spring semester?',
        short: 'When does registration open?',
        source: 'Official Google Classroom Announcement',
        sourceText: 'Posted Nov 2 by Registrar Office: \u201cCourse registration for Spring semester begins on Dec 1st on the Student Portal.\u201d',
        where: 'a Classroom post',
        reply: 'This was answered in our Google Classroom announcement of Nov 2: Course registration opens on Dec 1st via the student portal.',
        questions: [...SEED_FAQ_MATCHES]
      },
      {
        id: 'transcript',
        topic: 'How do I apply for an official transcript?',
        short: 'How do I apply for a transcript?',
        source: 'Registrar Office page: Transcripts',
        sourceText: 'Requests are made at Window 3 with your roll number. Normal processing takes 3 working days.',
        where: 'the Registrar page',
        reply: 'Transcript requests are made at Window 3 of the Registrar Office with your roll number. Normal processing takes 3 working days.',
        questions: [
          'How can I get my transcript?',
          'Where do I apply for an official transcript?',
          'Transcript needed for a visa, who do I ask?',
          'How long does a transcript take?',
          'Is the transcript request online?',
          'Transcript fee and process please'
        ]
      },
      {
        id: 'fees',
        topic: 'Where is the fee instalment form?',
        short: 'Where is the fee instalment form?',
        source: 'Accounts Office notice, Nov 5',
        sourceText: 'The instalment form is on the student portal under Fees. Submit it before the first due date.',
        where: 'an Accounts notice',
        reply: 'The fee instalment form is on the student portal under Fees (Accounts notice of Nov 5). Please submit it before the first due date.',
        questions: [
          'Where can I find the fee instalment form?',
          'How do I request fee instalments?',
          'Instalment form link please',
          'Can the fee be paid in parts?',
          'Last date for fee instalment request?'
        ]
      }
    ];
  }

  // The 20 repeated-question emails are real inbox emails (ids 101-120), each
  // tagged with the group it belongs to. Groups are always derived from them.
  function makeFaqEmails() {
    const times = ['3 days ago', '2 days ago', 'Yesterday', '20 hours ago', '10 hours ago', '6 hours ago', 'Today, 9:30 AM', 'Today, 11:20 AM', 'Today, 12:40 PM'];
    const out = [];
    let seq = 0;
    makeFaqGroups().forEach(g => {
      g.questions.forEach(q => {
        const d = (typeof FAQ_DETAILS !== 'undefined' && FAQ_DETAILS[q]) || { subject: q.replace(/\?$/, ''), firstLine: q };
        const who = (typeof FAQ_SENDERS !== 'undefined' && FAQ_SENDERS[q]) || { name: 'Student', rollNo: '' };
        const m = /^(\d{2})/.exec(who.rollNo || '');
        out.push({
          id: 101 + seq,
          subject: d.subject,
          student: who.name,
          rollNo: who.rollNo,
          batch: m ? 'Batch ' + m[1] : '',
          received: times[(seq * 4) % times.length],
          opened: false,
          status: 'Not opened',
          statusClass: 'unopened',
          statusIcon: ICONS.circleDot,
          urgent: false,
          content: 'Dear Academic Office,\n\n' + d.firstLine + '\n\nRegards,\n' + who.name,
          faqGroup: g.id,
          faqQuestion: q,
          faqSeq: seq
        });
        seq++;
      });
    });
    return out;
  }
  function makeAllEmails() {
    return JSON.parse(JSON.stringify(SEED_EMAILS)).concat(makeFaqEmails());
  }
  const PAGE_SIZE = 10;

  // --- CAMPUS FAQ (student page) ---
  const CAMPUS_FAQS = [
    { q: 'When does registration open for Spring semester?', a: 'Course registration for Spring semester begins on Dec 1st on the Student Portal (Registrar Office notice, Nov 2).' },
    { q: 'How do I apply for an official transcript?', a: 'Go to Window 3 of the Registrar Office with your roll number. Normal processing takes 3 working days.' },
    { q: 'Where is the fee instalment form?', a: 'On the student portal under Fees. Submit it before the first due date (Accounts notice, Nov 5).' },
    { q: 'I was marked absent by mistake. What should I do?', a: 'Write to the Academic Office from your official university email with the course, date and your roll number.' },
    { q: 'My two courses clash in the timetable. Who decides?', a: 'The Academic Office. Send both course codes and your batch. The office will tell you the outcome.' },
    { q: 'How can I check what happened to an email I sent?', a: 'Open My Inquiries. Each email shows a status in words: not yet seen, seen and being handled, answered, or closed with a reason.' }
  ];

  // --- APPLICATION STATE ---
  const state = {
    role: 'academic', // 'academic' or 'student'
    emails: makeAllEmails(),
    closedEmails: [],
    answeredEmails: [], // L-11: replied emails are kept here, not deleted
    faqGroupDefs: makeFaqGroups(),
    faqGroups: [],
    sort: 'wait',
    shown: 10,
    faqQuery: '',
    activeFilter: 'all',
    timeFilter: 'any',
    helpOpen: false,
    statusHelpOpen: false,
    compose: { subject: 'Question from Hassan Ali (22K-4102)', body: '' },
    searchQuery: '',
    studentQuery: '',
    activeScreen: 'pending', // 'pending', 'email', 'repeat', 'empty', 'student-portal'
    openEmailId: 1,
    studentInquiries: [
      {
        id: 1,
        subject: "Section change request: CS301 (Data Structures)",
        submittedDate: "2 days ago",
        status: "Opened, no reply",
        statusLabel: "Under Review by Academic Office",
        statusClass: "opened",
        statusIcon: ICONS.mailOpen,
        officeReply: null,
        closeReason: null
      },
      {
        id: 99,
        subject: "When does registration open for Spring semester?",
        submittedDate: "3 days ago",
        status: "Answered elsewhere",
        statusLabel: "Answered in Official Classroom Notice",
        statusClass: "answered",
        statusIcon: ICONS.check,
        officeReply: "Official notice posted in Google Classroom: Spring registration opens on Dec 1st on the Student Portal.",
        closeReason: null
      },
      {
        id: 5,
        subject: "Course clash in timetable (CS205 & EE102)",
        submittedDate: "20 hours ago",
        status: "Not opened",
        statusLabel: "Submitted, waiting in office queue",
        statusClass: "unopened",
        statusIcon: ICONS.circleDot,
        officeReply: null,
        closeReason: null
      }
    ],
    lastUndo: null,
    user: null,
    settings: { mailConnected: true, lastSync: 'just now', largeText: false, reduceMotion: false, dyslexia: false, notify: true },
    lastScreen: null
  };

  // --- DOM REFERENCES ---
  const dom = {
    preloader: document.getElementById('preloader'),
    screenContainer: document.getElementById('screen-container'),
    banner: document.getElementById('app-banner'),
    bannerText: document.getElementById('banner-text'),
    undoBtn: document.getElementById('btn-undo'),
    bannerDismissBtn: document.getElementById('btn-banner-dismiss'),
    badgeInbox: document.getElementById('badge-inbox'),
    badgeFaqs: document.getElementById('badge-faqs'),
    badgeStudentActive: document.getElementById('badge-student-active'),
    navEmails: document.getElementById('nav-emails'),
    navFaqs: document.getElementById('nav-faqs'),
    navStudentInquiries: document.getElementById('nav-student-inquiries'),
    sidebarAcademicNav: document.getElementById('sidebar-academic-nav'),
    sidebarStudentNav: document.getElementById('sidebar-student-nav'),
    closeDialog: document.getElementById('close-dialog'),
    dialogSubject: document.getElementById('dialog-email-subject'),
    dialogError: document.getElementById('dialog-error'),
    dialogFieldset: document.getElementById('dialog-fieldset'),
    dialogConfirmBtn: document.getElementById('btn-dialog-confirm'),
    dialogCancelBtn: document.getElementById('btn-dialog-cancel'),
    announcer: document.getElementById('live-announcer')
  };

  function announce(msg) {
    if (!dom.announcer) return;
    dom.announcer.textContent = '';
    setTimeout(() => { dom.announcer.textContent = msg; }, 40);
  }

  // --- PRELOADER ---
  function initPreloader() {
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // Envelope intro: appear → flap opens → letter rises → zoom into the envelope (~2.4s)
    setTimeout(() => {
      if (dom.preloader) {
        dom.preloader.classList.add('loaded');
        setTimeout(() => dom.preloader.remove(), 700);
      }
    }, reduced ? 600 : 2350);
  }

  // Groups are derived from the emails that are still waiting and still tagged
  // with that group, so answering or closing one email updates its group too.
  function syncFaqGroups() {
    state.faqGroupDefs.forEach(g => {
      g.questions = state.emails
        .filter(e => e.faqGroup === g.id)
        .sort((a, b) => a.faqSeq - b.faqSeq)
        .map(e => e.faqQuestion);
    });
    state.faqGroups = state.faqGroupDefs.filter(g => g.questions.length > 0);
  }

  // --- BADGE UPDATES ---
  function updateBadges() {
    syncFaqGroups();
    const inboxCount = state.emails.length;
    const faqCount = state.faqGroups.length;

    if (dom.badgeInbox) {
      dom.badgeInbox.textContent = inboxCount;
      dom.badgeInbox.classList.toggle('zero', inboxCount === 0);
    }
    if (dom.badgeFaqs) {
      dom.badgeFaqs.textContent = String(faqCount);
      dom.badgeFaqs.classList.toggle('zero', faqCount === 0);
    }
    if (dom.badgeStudentActive) {
      dom.badgeStudentActive.textContent = state.studentInquiries.length;
    }
  }

  // --- FEEDBACK BANNER & UNDO (Norman's Slip & Error Reversibility) ---
  // L-09: no more auto-dismiss. The banner (and its Undo) stays until the
  // officer dismisses it with the new Dismiss button, or performs another
  // action (every render*Screen() call hides whatever banner came before).
  function showFeedbackBanner(text, canUndo = false) {
    dom.bannerText.textContent = text;
    dom.undoBtn.hidden = !canUndo;
    dom.banner.hidden = false;
    dom.banner.style.opacity = '1';
    dom.banner.style.transform = 'translateY(0)';
    // L-10: the banner already has role="status" aria-live="polite" in the
    // markup, so it announces itself; this call also pushes it through the
    // shared live region some screen readers pick up more reliably.
    announce(text);
  }

  function hideBanner() {
    dom.banner.hidden = true;
  }

  // L-13: focus goes somewhere predictable after an action, not to the top
  // of the page. Each render*Screen() focuses its own heading by default;
  // a click handler that knows a better target (a filter tab, the banner,
  // a specific row) focuses that instead, right after the render call.
  function focusHeading(id) {
    const h = document.getElementById(id);
    if (!h) return;
    if (!h.hasAttribute('tabindex')) h.setAttribute('tabindex', '-1');
    h.focus({ preventScroll: true });
  }
  function focusBannerControl() {
    const target = (dom.undoBtn && !dom.undoBtn.hidden) ? dom.undoBtn : dom.bannerDismissBtn;
    if (target) target.focus({ preventScroll: true });
  }

  // --- ROLE SWITCHING (Academic Office vs Student Laptop Portal) ---
  function setRole(newRole) {
    state.role = newRole;
    hideBanner();
    document.getElementById('account-name').textContent = newRole === 'academic' ? 'Academic Office' : 'Hassan Ali';
    document.getElementById('account-menu-who').textContent = newRole === 'academic' ? 'Signed in as Academic Office' : 'Signed in as Hassan Ali (22K-4102)';
    document.getElementById('menu-switch').textContent = newRole === 'academic' ? 'Switch to student portal' : 'Switch to academic office';

    if (newRole === 'academic') {
      dom.sidebarAcademicNav.hidden = false;
      dom.sidebarStudentNav.hidden = true;
      renderPendingScreen();
      announce("Signed in to the Academic Office workspace");
    } else {
      dom.sidebarAcademicNav.hidden = true;
      dom.sidebarStudentNav.hidden = false;
      renderStudentPortalScreen();
      announce("Signed in to the student portal for Hassan Ali");
    }
  }

  // --- SIGN-IN (simulated), ACCOUNT MENU, SETTINGS ---
  // Start every new screen at the top
  function toTop() {
    window.scrollTo(0, 0);
    const m = document.getElementById('main-workspace');
    if (m) m.scrollTop = 0;
  }
  function onScreen(name) {
    if (state.lastScreen !== name) { toTop(); if (name === 'pending') state.shown = PAGE_SIZE; }
    state.lastScreen = name;
  }

  function markNav(id) {
    document.querySelectorAll('.nav-link-btn').forEach(b => b.removeAttribute('aria-current'));
    const el = document.getElementById(id);
    if (el) el.setAttribute('aria-current', 'page');
  }

  function showLogin(prefill) {
    state.user = null;
    closeAccountMenu();
    hideBanner();
    document.body.classList.add('logged-out');
    document.getElementById('login-error').hidden = true;
    ['login-user', 'login-pass'].forEach(id => { const f = document.getElementById(id); f.removeAttribute('aria-invalid'); f.removeAttribute('aria-describedby'); });
    const shw = document.getElementById('login-show'); if (shw) { shw.checked = false; document.getElementById('login-pass').type = 'password'; }
    document.getElementById('login-user').value = prefill || '';
    document.getElementById('login-pass').value = '';
    (prefill ? document.getElementById('login-pass') : document.getElementById('login-user')).focus();
    announce('Signed out. Sign in to continue.');
  }

  function attemptLogin(e) {
    e.preventDefault();
    const u = document.getElementById('login-user').value.trim().toLowerCase();
    const p = document.getElementById('login-pass').value;
    const role = u === 'admin' ? 'academic' : (u === 'student' ? 'student' : null);
    if (!role || p !== '12345') {
      const err = document.getElementById('login-error');
      err.hidden = false;
      announce(err.textContent.trim());
      ['login-user', 'login-pass'].forEach(id => { const f = document.getElementById(id); f.setAttribute('aria-invalid', 'true'); f.setAttribute('aria-describedby', 'login-error'); });
      document.getElementById('login-pass').value = '';
      document.getElementById('login-pass').focus();
      return;
    }
    state.user = role;
    state.searchQuery = '';
    state.studentQuery = '';
    state.activeFilter = 'all';
    state.timeFilter = 'any';
    document.body.classList.remove('logged-out');
    state.lastScreen = null;
    setRole(role);
    toTop();
    document.getElementById('main-workspace').focus({ preventScroll: true });
  }

  function closeAccountMenu() {
    const m = document.getElementById('account-menu');
    if (m) m.hidden = true;
    const b = document.getElementById('btn-account');
    if (b) b.setAttribute('aria-expanded', 'false');
  }

  function renderSettingsScreen() {
    state.activeScreen = 'settings';
    onScreen('settings');
    hideBanner(); // L-09
    markNav(state.role === 'academic' ? 'nav-settings' : 'nav-student-settings');
    const officer = state.role === 'academic';
    const st = state.settings;
    dom.screenContainer.innerHTML = `
      <section aria-labelledby="heading-settings">
        <h1 id="heading-settings" style="font-weight: 700; margin-bottom: 6px;">Settings</h1>
        <p style="color: var(--muted); margin-bottom: 24px; font-size: var(--fs-body);">Changes apply to this session of the prototype and are not saved afterwards.</p>

        <div class="settings-card">
          <h2>Account</h2>
          <p style="margin:0 0 4px 0;"><strong>${officer ? 'Academic Office' : 'Hassan Ali'}</strong></p>
          <p style="margin:0; color: var(--muted); font-size: var(--fs-sm);">${officer ? 'Staff workspace: reply to, close and group student emails.' : 'Roll no. 22K-4102 · Batch 22 · BS Computer Science'}</p>
        </div>

        <div class="settings-card">
          <h2>Connected mailbox</h2>
          <p style="margin:0 0 6px 0;"><strong>${officer ? 'academic.office@nu.edu.pk' : '22k-4102@nu.edu.pk'}</strong></p>
          <p style="margin:0 0 10px 0;" id="mail-status">${st.mailConnected
            ? '<span class="status-dot on" aria-hidden="true"></span> Connected. Last checked ' + st.lastSync + '.'
            : '<span class="status-dot" aria-hidden="true"></span> Not connected. ' + (officer ? 'New student emails will not appear.' : 'Your email status will not update.')}</p>
          <p style="margin:0 0 14px 0; color: var(--muted); font-size: var(--fs-sm);">${officer
            ? 'MailMesh watches this mailbox for opened and unanswered student emails. Only the status is tracked.'
            : 'MailMesh uses your university email to show you where each message you sent stands.'}</p>
          <div style="display:flex; gap:10px; flex-wrap:wrap;">
            <button type="button" class="btn btn-secondary" id="btn-mail-sync" ${st.mailConnected ? '' : 'disabled'}><span>Check now</span></button>
            <button type="button" class="btn btn-secondary" id="btn-mail-toggle"><span>${st.mailConnected ? 'Disconnect' : 'Connect mailbox'}</span></button>
          </div>
          <p style="margin:12px 0 0 0; color: var(--muted); font-size: var(--fs-xs);">Prototype: this connection is simulated. No real mailbox is linked.</p>
        </div>

        <div class="settings-card">
          <h2>Display</h2>
          <label class="settings-row"><input type="checkbox" id="set-large" ${st.largeText ? 'checked' : ''}>
            <span>Larger text<small>Makes everything about 15% bigger.</small></span></label>
 <label class="settings-row"><input type="checkbox" id="set-dys" ${st.dyslexia ? 'checked' : ''}>
            <span>Easier-to-read text<small>Switches to a wider, clearer font with more space between letters, words and lines. Helpful for dyslexia and tired eyes.</small></span></label>
          <label class="settings-row"><input type="checkbox" id="set-motion" ${st.reduceMotion ? 'checked' : ''}>
            <span>Reduce motion<small>Turns off animations and fades.</small></span></label>
        </div>

        <div class="settings-card">
          <h2>Notifications</h2>
          <label class="settings-row"><input type="checkbox" id="set-notify" ${st.notify ? 'checked' : ''}>
            <span>${officer ? 'Daily reminder of opened emails with no reply' : 'Tell me when the status of my email changes'}<small>Prototype setting. No messages are actually sent.</small></span></label>
        </div>

        <button type="button" class="btn btn-secondary" id="btn-settings-logout"><span>Log out</span></button>
      </section>
    `;
    document.getElementById('btn-mail-sync').addEventListener('click', () => {
      st.lastSync = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      renderSettingsScreen();
      announce('Mailbox checked. No new changes.');
      document.getElementById('btn-mail-sync').focus();
    });
    document.getElementById('btn-mail-toggle').addEventListener('click', () => {
      st.mailConnected = !st.mailConnected;
      if (st.mailConnected) st.lastSync = 'just now';
      renderSettingsScreen();
      announce(st.mailConnected ? 'Mailbox connected' : 'Mailbox disconnected');
      document.getElementById('btn-mail-toggle').focus();
    });
    document.getElementById('set-large').addEventListener('change', ev => {
      st.largeText = ev.target.checked; document.body.style.zoom = st.largeText ? '1.15' : '';
      announce('Larger text ' + (st.largeText ? 'on' : 'off'));
    });
    document.getElementById('set-dys').addEventListener('change', ev => {
      st.dyslexia = ev.target.checked; document.body.classList.toggle('easy-read', st.dyslexia);
      announce('Easier-to-read text ' + (st.dyslexia ? 'on' : 'off'));
    });
    document.getElementById('set-motion').addEventListener('change', ev => {
      st.reduceMotion = ev.target.checked; document.body.classList.toggle('reduce-motion', st.reduceMotion);
      announce('Reduce motion ' + (st.reduceMotion ? 'on' : 'off'));
    });
    document.getElementById('set-notify').addEventListener('change', ev => {
      st.notify = ev.target.checked; announce('Notifications ' + (st.notify ? 'on' : 'off'));
    });
    document.getElementById('btn-settings-logout').addEventListener('click', () => showLogin(''));
    updateBadges(); // L-12
    focusHeading('heading-settings'); // L-13
  }

  // --- SCREEN: STUDENT LAPTOP PORTAL ---
  function renderStudentPortalScreen(focusTarget) {
    state.activeScreen = 'student-portal'; onScreen('student-portal'); markNav('nav-student-inquiries');
    hideBanner(); // L-09
    const sq = state.studentQuery.trim().toLowerCase();
    const studentList = state.studentInquiries.filter(i => !sq || sq.split(/\s+/).filter(Boolean).every(w =>
      (norm(i.subject) + ' ' + norm(i.status) + ' ' + norm(i.statusLabel) + ' ' + norm(i.officeReply) + ' ' + norm(i.closeReason)).indexOf(w) !== -1));

    let html = `
      <section aria-labelledby="heading-student-portal">
        <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom: 24px; flex-wrap:wrap; gap: 16px;">
          <div>
            <h1 id="heading-student-portal" style="font-weight: 700; color: var(--ink); margin-bottom: 4px;">
              My Submitted Inquiries &amp; Status
            </h1>
            <p style="color: var(--muted); font-size: var(--fs-sm);">
              Student: <strong style="color: var(--ink);">Hassan Ali (22K-4102)</strong> &bull; Batch 22 (BS Computer Science)
            </p>
          </div>
          <button type="button" class="btn btn-secondary" id="btn-switch-to-office" style="font-size: var(--fs-xs);">
            ${ICONS.user}
            <span>Switch back to Academic Office</span>
          </button>
        </div>

        <div class="student-portal-container">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 16px; border-bottom: 1px solid var(--divider); padding-bottom: 10px;">
            <span style="font-size: var(--fs-body); font-weight: 700;">Active Requests (${state.studentInquiries.length})</span>
            <span style="font-size: var(--fs-xs); color: var(--muted);">Status updates synchronized with Academic Office</span>
          </div>

          <div class="search-row">
            <label for="student-search" class="search-label">Search your requests</label>
            <input type="search" id="student-search" class="search-input" autocomplete="off"
              placeholder="Subject, status or reply" value="${state.studentQuery.replace(/"/g, '&quot;')}" aria-describedby="student-search-status">
            <p id="student-search-status" class="search-status" role="status">${studentList.length} of ${state.studentInquiries.length} requests shown</p>
          </div>

          <div class="filter-note-row" style="margin: 0 0 4px 0;">
            <span style="font-size: var(--fs-xs); color: var(--muted);">What do the statuses mean?</span>
            <button type="button" class="info-btn" id="btn-status-help" aria-expanded="${state.statusHelpOpen ? 'true' : 'false'}" aria-controls="status-help" aria-label="What do the statuses mean?">
              <svg class="svg-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>
            </button>
          </div>
          <div class="tab-help" id="status-help" role="region" aria-label="What the statuses mean" ${state.statusHelpOpen ? '' : 'hidden'}>
            <div class="tab-help-key" style="border-top: 0; margin-top: 0; padding-top: 0;">
              <span class="legend-item">${ICONS.circleDot}<span>Waiting: not opened yet</span></span>
              <span class="legend-item">${ICONS.mailOpen}<span>Under review: opened, no reply yet</span></span>
              <span class="legend-item">${ICONS.check}<span>Answered</span></span>
              <span class="legend-item">${ICONS.cross}<span>Closed, with a reason</span></span>
            </div>
          </div>

          <div>
            ${studentList.length === 0 ? '<p style="padding: 24px; text-align: center; color: var(--muted);">No requests match your search.</p>' : ''}
            ${studentList.map(item => `
              <article class="student-inquiry-row">
                <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap: 10px; margin-bottom: 8px;">
                  <div>
                    <h2 style="font-weight: 700; color: var(--ink); margin-bottom: 2px;">
                      ${item.subject}
                    </h2>
                    <span style="font-size: var(--fs-xs); color: var(--muted);">Submitted: ${item.submittedDate}</span>
                  </div>

                  <span class="chip chip-${item.statusClass}">
                    ${item.statusIcon}
                    <span>${item.statusLabel}</span>
                  </span>
                </div>

                ${item.officeReply ? `
                  <div class="student-response-box">
                    <strong>Official Academic Office Reply:</strong>
                    <div style="margin-top: 4px; color: var(--ink); white-space: pre-line;">${item.officeReply}</div>
                  </div>
                ` : ''}

                ${item.closeReason ? `
                  <div class="student-response-box" style="border-left-color: var(--muted); background-color: var(--surface-alt);">
                    <strong>Academic Office Notice:</strong>
                    <div style="margin-top: 4px; color: var(--ink);">Closed without reply. Reason: <em>"${item.closeReason}"</em></div>
                  </div>
                ` : ''}

                <div style="margin-top: 10px;">
                  <button type="button" class="btn btn-secondary btn-open-student-inquiry" data-id="${item.id}"
                    aria-label="Open: ${item.subject}. Status: ${item.statusLabel}.">
                    ${ICONS.mailOpen}
                    <span>Open</span>
                  </button>
                </div>
              </article>
            `).join('')}
          </div>
        </div>
      </section>
    `;

    dom.screenContainer.innerHTML = html;
    updateBadges(); // L-12
    if (focusTarget === 'backFrom' && state.lastOpenedStudentId != null) {
      const row = document.querySelector(`.btn-open-student-inquiry[data-id="${state.lastOpenedStudentId}"]`);
      if (row) row.focus({ preventScroll: true }); else focusHeading('heading-student-portal');
    } else {
      focusHeading('heading-student-portal'); // L-13
    }

    const stHelp = document.getElementById('btn-status-help');
    if (stHelp) stHelp.addEventListener('click', () => {
      state.statusHelpOpen = !state.statusHelpOpen;
      document.getElementById('status-help').hidden = !state.statusHelpOpen;
      stHelp.setAttribute('aria-expanded', String(state.statusHelpOpen));
    });
    document.getElementById('btn-switch-to-office').addEventListener('click', () => showLogin('admin'));

    document.querySelectorAll('.btn-open-student-inquiry').forEach(btn => {
      btn.addEventListener('click', () => openStudentInquiry(parseInt(btn.dataset.id, 10)));
    });

    const stuSearch = document.getElementById('student-search');
    stuSearch.addEventListener('input', () => {
      state.studentQuery = stuSearch.value;
      const pos = stuSearch.selectionStart;
      renderStudentPortalScreen();
      const again = document.getElementById('student-search');
      again.focus();
      try { again.setSelectionRange(pos, pos); } catch (err) {}
    });
  }

  // --- STUDENT: OPEN A SINGLE INQUIRY (a11y fix, post-D6-merge) ---
  // Previously the student portal only listed rows with no way to open one -
  // nothing in the list was focusable, so a student using the keyboard or a
  // screen reader had nothing to land on and the status text next to each
  // row was effectively unreachable. Every row now has a real "Open" button
  // with an accessible name that includes the subject and status, and it
  // leads to a full read-only detail view with the student's own message.
  function openStudentInquiry(id) {
    state.lastOpenedStudentId = id; // L-13: "Back" returns focus to this row's Open button
    renderStudentInquiryScreen(id);
  }

  function renderStudentInquiryScreen(id) {
    hideBanner();
    const item = state.studentInquiries.find(si => si.id === id);
    if (!item) { renderStudentPortalScreen(); return; }
    state.activeScreen = 'student-inquiry'; onScreen('student-inquiry'); markNav('nav-student-inquiries');

    // The student portal only tracks status/reply fields per inquiry, not
    // the original message - look it up from the shared seed data by id so
    // the student can see what they actually wrote.
    const original = SEED_EMAILS.find(e => e.id === id);

    const html = `
      <section aria-labelledby="heading-student-inquiry">
        <div style="margin-bottom: 16px;">
          <a href="#" class="btn-link" id="btn-back-student-inquiry">
            ${ICONS.back}
            <span>Back to My Requests</span>
          </a>
        </div>

        <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap: 10px; margin-bottom: 6px;">
          <h1 id="heading-student-inquiry" style="font-weight: 700; color: var(--ink); margin: 0;">
            ${item.subject}
          </h1>
          <span class="chip chip-${item.statusClass}">
            ${item.statusIcon}
            <span>${item.statusLabel}</span>
          </span>
        </div>
        <p style="color: var(--muted); font-size: var(--fs-sm); margin-bottom: 24px;">Submitted: ${item.submittedDate}</p>

        <div class="student-portal-container" style="margin-bottom: 20px;">
          <h2 style="font-weight: 700; margin-bottom: 10px;">Your message</h2>
          ${original
            ? `<div style="white-space: pre-line; color: var(--ink); font-size: var(--fs-sm); line-height: 1.6;">${original.content}</div>`
            : `<p style="color: var(--muted); font-size: var(--fs-sm);">The original wording isn't stored for this demo request, but its current status is shown above.</p>`}
        </div>

        ${item.officeReply ? `
          <div class="student-response-box">
            <strong>Official Academic Office Reply:</strong>
            <div style="margin-top: 4px; color: var(--ink); white-space: pre-line;">${item.officeReply}</div>
          </div>
        ` : ''}

        ${item.closeReason ? `
          <div class="student-response-box" style="border-left-color: var(--muted); background-color: var(--surface-alt);">
            <strong>Academic Office Notice:</strong>
            <div style="margin-top: 4px; color: var(--ink);">Closed without reply. Reason: <em>"${item.closeReason}"</em></div>
          </div>
        ` : ''}

        ${!item.officeReply && !item.closeReason ? `
          <p style="color: var(--muted); font-size: var(--fs-sm);">No reply yet. The Academic Office has not responded to this request.</p>
        ` : ''}
      </section>
    `;

    dom.screenContainer.innerHTML = html;
    updateBadges();
    focusHeading('heading-student-inquiry'); // L-13

    document.getElementById('btn-back-student-inquiry').addEventListener('click', (e) => {
      e.preventDefault();
      renderStudentPortalScreen('backFrom'); // L-13: focus returns to the row just left
    });
  }

  // --- SCREEN 1: EMAILS (HUB) ---
  // L-18: search helpers (matches sender, roll number, subject and message text)
  function norm(s) { return String(s || '').replace(/<[^>]*>/g, ' ').toLowerCase(); }
  function matchesQuery(e, q) {
    if (!q) return true;
    const hay = norm(e.subject) + ' ' + norm(e.student) + ' ' + norm(e.rollNo) + ' ' + norm(e.content);
    return q.toLowerCase().split(/\s+/).filter(Boolean).every(w => hay.indexOf(w) !== -1);
  }
  // Hours since the email arrived (sample data is written as text, "now" is 3:00 PM)
  function ageHours(e) {
    const r = String(e.received || '').toLowerCase();
    let m = r.match(/(\d+)\s*day/); if (m) return parseInt(m[1], 10) * 24;
    m = r.match(/(\d+)\s*month/); if (m) return parseInt(m[1], 10) * 24 * 30;
    if (r.indexOf('yesterday') !== -1) return 30;
    m = r.match(/(\d+)\s*hour/); if (m) return parseInt(m[1], 10);
    m = r.match(/(\d+):(\d+)\s*(am|pm)/);
    if (m) { let h = parseInt(m[1], 10) % 12 + (m[3] === 'pm' ? 12 : 0); return Math.max(0.1, 15 - (h + parseInt(m[2], 10) / 60)); }
    return 0.1;
  }
  // Time filter ("Received"): how recent an email must be to be listed
  const CURRENT_SEMESTER = 'Fall 2026';
  const TIME_OPTIONS = [
    { value: 'any', label: 'Any time', hours: Infinity, note: '' },
    { value: '24', label: 'Last 24 hours', hours: 24, note: 'received in the last 24 hours' },
    { value: '72', label: 'Last 3 days', hours: 72, note: 'received in the last 3 days' },
    { value: '168', label: 'Last 7 days', hours: 168, note: 'received in the last 7 days' },
    { value: 'fall', label: 'This semester (Fall 2026)', semester: 'Fall 2026', note: 'received this semester (Fall 2026)' },
    { value: 'spring', label: 'Previous semester (Spring 2026)', semester: 'Spring 2026', note: 'received last semester (Spring 2026)' }
  ];
  function timeLabel() { return (TIME_OPTIONS.find(o => o.value === state.timeFilter) || TIME_OPTIONS[0]).label; }
  function semesterOf(e) { return e.semester || CURRENT_SEMESTER; }
  function inTime(e) {
    const o = TIME_OPTIONS.find(t => t.value === state.timeFilter) || TIME_OPTIONS[0];
    if (o.semester) return semesterOf(e) === o.semester;
    return ageHours(e) <= o.hours;
  }
  // Opened emails with no reply are what the officer owes, so they are listed first;
  // the chosen sort order applies inside each group.
  function sortList(arr) {
    const cmp = (x, y) => state.sort === 'new' ? ageHours(x) - ageHours(y) : ageHours(y) - ageHours(x);
    const history = state.activeFilter === 'closed' || state.activeFilter === 'answered';
    const owed = e => !history && e.opened && e.statusClass === 'opened';
    const first = arr.filter(owed).sort(cmp);
    const rest = arr.filter(e => !owed(e)).sort(cmp);
    return first.concat(rest);
  }

  function filterCounts() {
    const q = state.searchQuery.trim();
    // Counts reflect every email still waiting, including the 20 grouped ones -
    // they still need a reply, they're just represented by a group card instead
    // of a row (see getFilteredList). This keeps the tab badges consistent with
    // the "Waiting for your reply (N)" heading above them, and with the rule
    // that removing one email from a group must not change the total count.
    const open = state.emails.filter(e => matchesQuery(e, q) && inTime(e));
    return {
      all: open.length,
      unread: open.filter(e => !e.opened).length,
      opened: open.filter(e => e.opened && e.statusClass === 'opened').length,
      urgent: open.filter(e => e.urgent || e.followup).length,
      answered: state.answeredEmails.filter(e => matchesQuery(e, q) && inTime(e)).length, // L-11
      closed: state.closedEmails.filter(e => matchesQuery(e, q) && inTime(e)).length
    };
  }

  function renderPendingScreen(focusTarget) {
    syncFaqGroups();
    hideBanner(); // L-09: any new screen clears whatever banner came before
    state.activeScreen = 'pending'; onScreen('pending'); markNav('nav-emails');
    dom.navEmails.setAttribute('aria-current', 'page');
    dom.navFaqs.removeAttribute('aria-current');

    if (state.emails.length === 0 && state.activeFilter !== 'closed' && state.activeFilter !== 'answered') {
      renderEmptyScreen();
      return;
    }

    const q = state.searchQuery.trim();
    const historySource = state.activeFilter === 'closed' ? state.closedEmails
      : state.activeFilter === 'answered' ? state.answeredEmails // L-11
      : null;
    const list = sortList(historySource ? historySource.filter(e => matchesQuery(e, q) && inTime(e)) : getFilteredList());
    const visible = list.slice(0, state.shown);
    const openedCount = state.emails.filter(e => e.opened).length;
    const counts = filterCounts();
    const searching = state.searchQuery.trim() !== '';
    const groupedCount = state.faqGroups.reduce((n, g) => n + g.questions.length, 0);

    let html = `
      <section aria-labelledby="heading-pending">
        <h1 id="heading-pending" style="font-weight: 700; margin-bottom: 6px;">
          Waiting for your reply (${state.emails.length})
        </h1>
        <p style="color: var(--muted); margin-bottom: 24px; font-size: var(--fs-body);">
          <strong style="color: var(--ink);">${openedCount}</strong> of these you have already opened (marked with a thick bar on the left). Opened ones are listed first, then ${state.sort === 'wait' ? 'the longest waiting' : 'the newest'}. ${groupedCount} are repeated questions, grouped below.
        </p>

        <!-- L-18: search -->
        <div class="toolbar-row">
        <div class="search-row">
          <label for="email-search" class="search-label">Search emails</label>
          <input type="search" id="email-search" class="search-input" autocomplete="off"
            placeholder="Sender, roll number, subject or message" value="${state.searchQuery.replace(/"/g, '&quot;')}"
            aria-describedby="search-status">
          <p id="search-status" class="search-status" role="status">${searching ? (list.length + ' email' + (list.length === 1 ? '' : 's') + ' match' + (list.length === 1 ? 'es' : '') + ' \u201c' + state.searchQuery.trim().replace(/</g, '&lt;') + '\u201d in this tab') : ''}</p>
        </div>
        <div class="sort-box">
          <span id="sort-label" class="search-label">Sort by</span>
          <div class="dd">
            <button type="button" id="sort-btn" class="dd-btn" aria-haspopup="listbox" aria-expanded="false" aria-labelledby="sort-label sort-btn">
              <span>${state.sort === 'wait' ? 'Longest waiting first' : 'Newest first'}</span>
              <svg class="svg-icon svg-icon-sm" viewBox="0 0 24 24" aria-hidden="true"><polyline points="6 9 12 15 18 9"></polyline></svg>
            </button>
            <ul id="sort-list" class="dd-list" role="listbox" aria-labelledby="sort-label" tabindex="-1" hidden>
              <li role="option" id="sort-opt-wait" data-value="wait" aria-selected="${state.sort === 'wait'}">Longest waiting first</li>
              <li role="option" id="sort-opt-new" data-value="new" aria-selected="${state.sort === 'new'}">Newest first</li>
            </ul>
          </div>
        </div>
        <div class="sort-box">
          <span id="tf-label" class="search-label">Received</span>
          <div class="dd">
            <button type="button" id="tf-btn" class="dd-btn" aria-haspopup="listbox" aria-expanded="false" aria-labelledby="tf-label tf-btn">
              <span>${timeLabel()}</span>
              <svg class="svg-icon svg-icon-sm" viewBox="0 0 24 24" aria-hidden="true"><polyline points="6 9 12 15 18 9"></polyline></svg>
            </button>
            <ul id="tf-list" class="dd-list" role="listbox" aria-labelledby="tf-label" tabindex="-1" hidden>
              ${TIME_OPTIONS.map(o => `<li role="option" id="tf-opt-${o.value}" data-value="${o.value}" aria-selected="${state.timeFilter === o.value}">${o.label}</li>`).join('')}
            </ul>
          </div>
        </div>
        </div>

        <!-- Filters (Hick-Hyman Law). L-19: one-line helper under each tab. L-20: a count on every tab -->
        <div class="filter-row" role="group" aria-label="Filter emails by status">
          <button type="button" class="filter-btn" data-filter="all" aria-pressed="${state.activeFilter === 'all'}" aria-describedby="help-all">
            <span class="filter-top"><span>All</span><span class="badge">${counts.all}</span></span>
            <span class="filter-help" id="help-all" role="tooltip">Every email still waiting</span>
          </button>
          <button type="button" class="filter-btn" data-filter="unread" aria-pressed="${state.activeFilter === 'unread'}" aria-describedby="help-unread">
            <span class="filter-top">${ICONS.circleDot}<span>Not opened</span><span class="badge">${counts.unread}</span></span>
            <span class="filter-help" id="help-unread" role="tooltip">Emails you have not opened yet</span>
          </button>
          <button type="button" class="filter-btn" data-filter="opened" aria-pressed="${state.activeFilter === 'opened'}" aria-describedby="help-opened">
            <span class="filter-top">${ICONS.mailOpen}<span>Opened, no reply</span><span class="badge">${counts.opened}</span></span>
            <span class="filter-help" id="help-opened" role="tooltip">Opened but not answered yet</span>
          </button>
          <button type="button" class="filter-btn" data-filter="urgent" aria-pressed="${state.activeFilter === 'urgent'}" aria-describedby="help-urgent">
            <span class="filter-top">${ICONS.clock}<span>Urgent or follow-up</span><span class="badge">${counts.urgent}</span></span>
            <span class="filter-help" id="help-urgent" role="tooltip">Marked urgent, or the student wrote again</span>
          </button>
          <button type="button" class="filter-btn" data-filter="answered" aria-pressed="${state.activeFilter === 'answered'}" aria-describedby="help-answered">
            <span class="filter-top">${ICONS.check}<span>Answered</span><span class="badge">${counts.answered}</span></span>
            <span class="filter-help" id="help-answered" role="tooltip">You replied; kept here so it is never lost from view</span>
          </button>
          <button type="button" class="filter-btn" data-filter="closed" aria-pressed="${state.activeFilter === 'closed'}" aria-describedby="help-closed">
            <span class="filter-top">${ICONS.cross}<span>Closed</span><span class="badge">${counts.closed}</span></span>
            <span class="filter-help" id="help-closed" role="tooltip">Closed with a reason, no reply sent</span>
          </button>
        </div>

        <div class="filter-note-row">
          <p class="filter-note" id="filter-note">${{all: 'Every email still waiting', unread: 'Emails you have not opened yet', opened: 'Opened but not answered yet', urgent: 'Marked urgent, or the student wrote again', answered: 'You replied; kept here so it is never lost from view', closed: 'Closed with a reason, no reply sent'}[state.activeFilter]}${state.timeFilter !== 'any' ? ' \u00b7 ' + (TIME_OPTIONS.find(o => o.value === state.timeFilter) || TIME_OPTIONS[0]).note : ''}</p>
          <button type="button" class="info-btn" id="btn-tab-help" aria-expanded="${state.helpOpen ? 'true' : 'false'}" aria-controls="tab-help" aria-label="What do the tabs and symbols mean?">
            <svg class="svg-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>
          </button>
        </div>
        <div class="tab-help" id="tab-help" role="region" aria-label="What the tabs and symbols mean" ${state.helpOpen ? '' : 'hidden'}>
          <dl>
            <div><dt>All</dt><dd>Every email still waiting</dd></div>
            <div><dt>Not opened</dt><dd>Emails you have not opened yet</dd></div>
            <div><dt>Opened, no reply</dt><dd>Opened but not answered yet</dd></div>
            <div><dt>Urgent or follow-up</dt><dd>Marked urgent, or the student wrote again</dd></div>
            <div><dt>Answered</dt><dd>You replied; kept here so it is never lost from view</dd></div>
            <div><dt>Closed</dt><dd>Closed with a reason, no reply sent</dd></div>
          </dl>
          <div class="tab-help-key" role="group" aria-label="Key to the list">
            <span class="legend-title">Key</span>
            <span class="legend-item"><span class="legend-bar" aria-hidden="true"></span>${ICONS.mailOpen}<span>Opened, no reply (thick bar)</span></span>
            <span class="legend-item">${ICONS.circleDot}<span>Not opened</span></span>
            <span class="legend-item">${ICONS.check}<span>Answered</span></span>
            <span class="legend-item">${ICONS.cross}<span>Closed with a reason</span></span>
          </div>
        </div>
        </div>

        <!-- Repeated questions: one slim strip, so the emails you owe stay at the top of the screen -->
        ${state.faqGroups.length > 0 && state.activeFilter !== 'closed' && state.activeFilter !== 'answered' && !searching ? `
          <div class="repeat-strip" role="region" aria-label="Repeated questions">
            <span class="repeated-tag">
              <svg class="svg-icon svg-icon-sm" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
              Repeated questions
            </span>
            <p class="repeat-strip-text"><strong>${groupedCount} emails</strong> ask the same ${state.faqGroups.length} questions. Answer each group once.</p>
            <button type="button" class="btn btn-secondary btn-goto-groups"><span>Review repeated questions</span></button>
          </div>
        ` : ''}

        <!-- Email List Table -->
        <div class="email-table" role="region" aria-label="Email inbox list">
          ${visible.length > 0 ? visible.map(e => `
            <article class="email-item ${e.opened ? 'is-opened' : ''}">
              <div>
                <div style="font-weight: 700; font-size: var(--fs-body); color: var(--ink);">
                  ${e.subject}
                </div>
                <div class="email-meta-info">
                  ${ICONS.user}
                  <span>${e.student} (${e.rollNo}) &bull; ${e.batch} &bull; ${e.received}${e.semester ? ' &bull; ' + e.semester : ''}</span>
                </div>
              </div>

              <div>
                <span class="chip chip-${e.statusClass}">
                  ${e.statusClass === 'opened' ? ICONS.mailOpen : (e.statusClass === 'answered' ? ICONS.check : (e.statusClass === 'closed' ? ICONS.cross : ICONS.circleDot))}
                  <span>${e.status}</span>
                </span>
                ${e.closeReason ? `<div style="font-size: var(--fs-xs); color: var(--muted); margin-top: 4px;">Reason: "${e.closeReason}"</div>` : ''}
                ${e.replyText ? `<div style="font-size: var(--fs-xs); color: var(--muted); margin-top: 4px;">You replied: "${e.replyText.length > 60 ? e.replyText.slice(0, 60) + '…' : e.replyText}"</div>` : ''}
              </div>

              <div>
                ${state.activeFilter === 'closed' ? `
                  <button type="button" class="btn btn-secondary btn-reopen-email" data-id="${e.id}" aria-label="Reopen email: ${e.subject}">
                    ${ICONS.undo}
                    <span>Reopen</span>
                  </button>
                ` : state.activeFilter === 'answered' ? '' : `
                  <button type="button" class="btn btn-secondary btn-open-email" data-id="${e.id}" aria-label="Open email: ${e.subject}">
                    <span>Open</span>
                  </button>
                `}
              </div>
            </article>
          `).join('') : `
            <div style="padding: 48px; text-align: center; color: var(--muted);">
              ${state.activeFilter === 'closed' ?
                (searching ? 'No closed emails match your search.' : 'No emails have been closed without a reply yet.') :
                state.activeFilter === 'answered' ?
                (searching ? 'No answered emails match your search.' : 'No emails have been replied to yet.') :
                (searching ? 'No emails match your search. Clear the search box to see them all.' : (state.faqGroups.length > 0 ? 'No other emails match this filter. Grouped emails are in the cards above.' : 'No emails match this filter.'))}
            </div>
          `}
        </div>
        ${list.length > visible.length ? `
          <div class="show-more-row">
            <p class="search-status" role="status">Showing ${visible.length} of ${list.length} emails</p>
            <button type="button" class="btn btn-secondary" id="btn-show-more"><span>Show ${Math.min(PAGE_SIZE, list.length - visible.length)} more</span></button>
          </div>
        ` : (list.length > PAGE_SIZE ? `<div class="show-more-row"><p class="search-status" role="status">Showing all ${list.length} emails</p></div>` : '')}
      </section>
    `;

    dom.screenContainer.innerHTML = html;
    updateBadges(); // L-12
    if (focusTarget === 'filter') {
      const btn = document.querySelector(`.filter-btn[data-filter="${state.activeFilter}"]`);
      if (btn) btn.focus({ preventScroll: true }); else focusHeading('heading-pending');
    } else if (focusTarget === 'backFrom' && state.lastOpenedId != null) {
      const row = document.querySelector(`.btn-open-email[data-id="${state.lastOpenedId}"], .btn-reopen-email[data-id="${state.lastOpenedId}"]`);
      if (row) row.focus({ preventScroll: true }); else focusHeading('heading-pending');
    } else {
      // Note: 'banner' is handled here too. The banner itself is still
      // hidden at this point (shown right after by showFeedbackBanner()),
      // so focusing it now would silently fail; the caller follows up with
      // focusBannerControl() once the banner is actually visible.
      focusHeading('heading-pending');
    }

    // Event Bindings
    const searchInput = document.getElementById('email-search');
    // Themed dropdowns (custom listbox so they match the theme): Sort by, Received
    function bindDropdown(btnId, menuId, current, onPick) {
      const btn = document.getElementById(btnId);
      const menu = document.getElementById(menuId);
      const opts = Array.from(menu.querySelectorAll('[role=option]'));
      let active = Math.max(0, opts.findIndex(o => o.dataset.value === current));
      const setActive = i => {
        active = (i + opts.length) % opts.length;
        opts.forEach((o, k) => o.classList.toggle('is-active', k === active));
        menu.setAttribute('aria-activedescendant', opts[active].id);
      };
      const open = () => { menu.hidden = false; btn.setAttribute('aria-expanded', 'true'); setActive(active); menu.focus(); };
      const close = refocus => { menu.hidden = true; btn.setAttribute('aria-expanded', 'false'); if (refocus) btn.focus(); };
      const choose = i => {
        const v = opts[i].dataset.value;
        close(false);
        if (v !== current) { onPick(v); }
        document.getElementById(btnId).focus();
      };
      btn.addEventListener('click', () => { menu.hidden ? open() : close(true); });
      btn.addEventListener('keydown', ev => { if (ev.key === 'ArrowDown' || ev.key === 'ArrowUp') { ev.preventDefault(); open(); } });
      opts.forEach((o, i) => { o.addEventListener('click', () => choose(i)); o.addEventListener('mousemove', () => setActive(i)); });
      menu.addEventListener('keydown', ev => {
        if (ev.key === 'ArrowDown') { ev.preventDefault(); setActive(active + 1); }
        else if (ev.key === 'ArrowUp') { ev.preventDefault(); setActive(active - 1); }
        else if (ev.key === 'Home') { ev.preventDefault(); setActive(0); }
        else if (ev.key === 'End') { ev.preventDefault(); setActive(opts.length - 1); }
        else if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); choose(active); }
        else if (ev.key === 'Escape') { ev.preventDefault(); ev.stopPropagation(); close(true); }
        else if (ev.key === 'Tab') { close(false); }
      });
      menu.addEventListener('blur', () => { setTimeout(() => { if (!menu.hidden && document.activeElement !== btn) close(false); }, 120); });
    }
    bindDropdown('sort-btn', 'sort-list', state.sort, v => {
      state.sort = v; state.shown = PAGE_SIZE;
      renderPendingScreen();
      announce('Sorted: ' + (v === 'wait' ? 'longest waiting first' : 'newest first'));
      document.getElementById('sort-btn').focus();
    });
    bindDropdown('tf-btn', 'tf-list', state.timeFilter, v => {
      state.timeFilter = v; state.shown = PAGE_SIZE;
      renderPendingScreen();
      announce('Showing emails received: ' + timeLabel());
      document.getElementById('tf-btn').focus();
    });
    const moreBtn = document.getElementById('btn-show-more');
    if (moreBtn) moreBtn.addEventListener('click', () => {
      const before = state.shown;
      state.shown += PAGE_SIZE;
      renderPendingScreen();
      const rows = document.querySelectorAll('.btn-open-email');
      if (rows[before]) rows[before].focus();
      announce('Showing more emails');
    });
    searchInput.addEventListener('input', () => {
      state.searchQuery = searchInput.value; state.shown = PAGE_SIZE;
      const pos = searchInput.selectionStart;
      renderPendingScreen();
      const again = document.getElementById('email-search');
      again.focus();
      try { again.setSelectionRange(pos, pos); } catch (err) {}
    });

    document.querySelectorAll('.filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        state.activeFilter = btn.dataset.filter; state.shown = PAGE_SIZE;
        renderPendingScreen('filter'); // L-13: focus stays on the tab just pressed
        announce(`Filtered to ${state.activeFilter} emails`);
      });
    });

    document.querySelectorAll('.btn-open-email').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = parseInt(btn.dataset.id, 10);
        openEmail(id);
      });
    });

    document.querySelectorAll('.btn-reopen-email').forEach(btn => { // L-11
      btn.addEventListener('click', () => reopenEmail(parseInt(btn.dataset.id, 10)));
    });

    document.querySelectorAll('.btn-goto-group').forEach(btn => {
      btn.addEventListener('click', () => {
        renderRepeatScreen(btn.dataset.group);
      });
    });
    const helpBtn = document.getElementById('btn-tab-help');
    if (helpBtn) helpBtn.addEventListener('click', () => {
      state.helpOpen = !state.helpOpen;
      document.getElementById('tab-help').hidden = !state.helpOpen;
      helpBtn.setAttribute('aria-expanded', String(state.helpOpen));
    });
    document.querySelectorAll('.btn-goto-groups').forEach(btn => btn.addEventListener('click', () => { renderGroupsScreen(); }));
  }

  // L-11: bring a closed email back into the live inbox
  function reopenEmail(id) {
    const idx = state.closedEmails.findIndex(e => e.id === id);
    if (idx === -1) return;
    const record = state.closedEmails.splice(idx, 1)[0];
    const restored = Object.assign({}, record, {
      status: 'Opened, no reply', statusClass: 'opened', closeReason: null
    });
    state.emails.unshift(restored);

    const studentInquiry = state.studentInquiries.find(si => si.id === id);
    if (studentInquiry) {
      studentInquiry.status = 'Opened, no reply';
      studentInquiry.statusLabel = 'Under Review by Academic Office';
      studentInquiry.statusClass = 'opened';
      studentInquiry.statusIcon = ICONS.mailOpen;
      studentInquiry.closeReason = null;
    }

    renderPendingScreen('banner');
    showFeedbackBanner(`Reopened: ${restored.subject}. Back in your inbox for a reply.`, false);
    focusBannerControl(); // L-13: banner is only visible after showFeedbackBanner runs
  }

  function getFilteredList() {
    const q = state.searchQuery.trim();
    return state.emails.filter(e => {
      if (!matchesQuery(e, q) || !inTime(e)) return false;
      // Grouped emails appear as group cards above the list, so hide them here (search still finds them)
      if (e.faqGroup && q === '') return false;
      if (state.activeFilter === 'unread') return !e.opened;
      if (state.activeFilter === 'opened') return e.opened && e.statusClass === 'opened';
      if (state.activeFilter === 'urgent') return e.urgent || e.followup;
      if (state.activeFilter === 'closed') return false;
      return true;
    });
  }

  // --- SCREEN 2: EMAIL AND REPLY ---
  function openEmail(id) {
    const email = state.emails.find(e => e.id === id);
    if (!email) return;

    email.opened = true;
    email.status = "Opened, no reply";
    email.statusClass = "opened";
    state.openEmailId = id;
    state.lastOpenedId = id; // L-13: so "Back" can return focus to this row
    state.activeScreen = 'email'; onScreen('email'); markNav('nav-emails');

    // Synchronize to Student perspective
    const studentInquiry = state.studentInquiries.find(si => si.id === email.id);
    if (studentInquiry) {
      studentInquiry.status = "Opened, no reply";
      studentInquiry.statusLabel = "Under Review by Academic Office";
      studentInquiry.statusClass = "opened";
      studentInquiry.statusIcon = ICONS.mailOpen;
    }

    hideBanner();
    renderEmailScreen(email);
    announce(`Viewing email: ${email.subject}`);
  }

  function renderEmailScreen(email) {
    hideBanner(); // L-09
    // Starter suggested text
    const defaultDraft = "Your request has been officially approved. Please collect your authorized slip from Window 2 tomorrow.";

    let html = `
      <section aria-labelledby="heading-email">
        <div style="margin-bottom: 16px;">
          <a href="#" class="btn-link" id="btn-back-hub">
            ${ICONS.back}
            <span>Back to emails</span>
          </a>
        </div>

        <div class="card-panel">
          <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom: 8px; flex-wrap:wrap; gap: 12px;">
            <div>
              <h1 id="heading-email" style="font-weight: 700; margin-bottom: 4px;">
                ${email.subject}
              </h1>
              <p style="color: var(--muted); margin: 0; font-size: var(--fs-sm);">
                From <strong>${email.student}</strong> (${email.rollNo}) &bull; ${email.batch} &bull; Received ${email.received}
              </p>
            </div>
            <span class="chip chip-${email.statusClass}">
              ${ICONS.mailOpen}
              <span>${email.status}</span>
            </span>
          </div>

          <!-- Email Message Body -->
          <div class="email-body-panel" role="article" aria-label="Student email text">
            <div style="font-size: var(--fs-xs); color: var(--muted); border-bottom: 1px solid var(--divider); padding-bottom: 8px; margin-bottom: 12px; display:flex; justify-content:space-between;">
              <span><strong>From:</strong> ${email.student} &lt;${email.rollNo.toLowerCase()}@nu.edu.pk&gt;</span>
              <span><strong>Verified Student</strong></span>
            </div>
            <div style="white-space: pre-line; color: var(--ink);">
              ${email.content}
            </div>
          </div>

          <!-- Reply Composer with Starter Draft -->
          <form onsubmit="return false;">
            <div class="composer-starter-tip">
              <label for="reply-box" style="font-weight: 700; font-size: var(--fs-body); color: var(--ink);">
                Your reply
              </label>
              <button type="button" class="btn-link" id="btn-toggle-draft" style="font-size: var(--fs-xs); text-decoration: underline;">
                ${ICONS.plus}
                <span>Insert suggested reply</span>
              </button>
            </div>

            <textarea 
              id="reply-box" 
              class="reply-textarea" 
              aria-describedby="reply-hint"
              placeholder="Type your official response to the student here..."
            ></textarea>
            
            <p id="reply-hint" style="color: var(--muted); font-size: var(--fs-sm); margin-bottom: 20px;">
              Send turns on once you write a reply or insert the suggested one. To close this email without answering, use "Close without reply" instead; the student will be shown your reason.
            </p>

            <div style="display:flex; gap: 14px; align-items:center; flex-wrap:wrap;">
              <button type="button" class="btn" id="btn-send-reply" disabled aria-disabled="true">
                ${ICONS.send}
                <span>Send reply</span>
              </button>
              <button type="button" class="btn btn-secondary" id="btn-open-close">
                <span>Close without reply&hellip;</span>
              </button>
            </div>
          </form>
        </div>
      </section>
    `;

    dom.screenContainer.innerHTML = html;
    updateBadges(); // L-12
    focusHeading('heading-email'); // L-13

    const replyBox = document.getElementById('reply-box');
    const sendBtn = document.getElementById('btn-send-reply');
    const closeBtn = document.getElementById('btn-open-close');
    const backBtn = document.getElementById('btn-back-hub');
    const toggleDraftBtn = document.getElementById('btn-toggle-draft');

    backBtn.addEventListener('click', (e) => {
      e.preventDefault();
      renderPendingScreen('backFrom'); // L-13: focus returns to the row just left
    });

    // L-01: the box starts empty; the officer may insert a suggested reply, then edit it
    toggleDraftBtn.addEventListener('click', () => {
      replyBox.value = defaultDraft;
      sendBtn.disabled = false;
      sendBtn.setAttribute('aria-disabled', 'false');
      replyBox.focus();
    });

    replyBox.addEventListener('input', () => {
      const hasText = replyBox.value.trim().length > 0;
      sendBtn.disabled = !hasText;
      sendBtn.setAttribute('aria-disabled', String(!hasText));
    });

    sendBtn.addEventListener('click', () => {
      if (sendBtn.disabled) return;

      const replyContent = replyBox.value.trim();
      sendBtn.innerHTML = `<span class="spinner" aria-hidden="true"></span> Sending reply...`;
      sendBtn.disabled = true;

      setTimeout(() => {
        const idx = state.emails.findIndex(e => e.id === email.id);
        let removed = null;
        if (idx !== -1) {
          removed = state.emails.splice(idx, 1)[0];
        }
        const base = removed || email;

        // L-11: keep the replied email visible (Answered tab), not deleted
        state.answeredEmails = state.answeredEmails.filter(e => e.id !== base.id);
        state.answeredEmails.unshift(Object.assign({}, base, {
          status: 'Answered', statusClass: 'answered', replyText: replyContent
        }));

        // Record for Undo
        state.lastUndo = {
          type: 'reply',
          email: base,
          index: idx !== -1 ? idx : 0,
          replyText: replyContent
        };

        // Update Student View
        const studentInquiry = state.studentInquiries.find(si => si.id === email.id);
        if (studentInquiry) {
          studentInquiry.status = "Answered";
          studentInquiry.statusLabel = "Answered by Academic Office";
          studentInquiry.statusClass = "answered";
          studentInquiry.statusIcon = ICONS.check;
          studentInquiry.officeReply = replyContent;
        }

        renderPendingScreen('banner'); // L-13: focus goes to the confirmation / Undo
        showFeedbackBanner(`Reply successfully sent: ${email.subject}. (Student portal updated to 'Answered')`, true);
        focusBannerControl();
      }, 500);
    });

    closeBtn.addEventListener('click', () => {
      openCloseModal(email);
    });
  }

  // --- SCREEN 3: CLOSE WITHOUT REASON MODAL ---
  function openCloseModal(email) {
    dom.dialogSubject.textContent = email.subject;
    dom.dialogError.hidden = true;
    dom.dialogFieldset.style.borderColor = 'var(--divider)';
    document.querySelectorAll('input[name="reason-option"]').forEach(r => r.checked = false);
    const otherBox = document.getElementById('reason-other-text');
    const previewEl = document.getElementById('reason-preview');
    otherBox.value = '';
    otherBox.disabled = true;
    previewEl.textContent = 'Choose a reason to see what the student will read.';
    const currentReason = () => {
      const sel = document.querySelector('input[name="reason-option"]:checked');
      if (!sel) return '';
      return sel.value === '__other__' ? otherBox.value.trim() : sel.value;
    };
    const updatePreview = () => {
      const sel = document.querySelector('input[name="reason-option"]:checked');
      otherBox.disabled = !(sel && sel.value === '__other__');
      const r = currentReason();
      if (r) { dom.dialogError.hidden = true; dom.dialogFieldset.style.borderColor = 'var(--divider)'; dom.dialogFieldset.style.borderWidth = '2px'; }
      previewEl.textContent = r ? 'The student will see: Closed without reply. Reason: “' + r + '”' : 'Choose a reason to see what the student will read.';
    };
    document.querySelectorAll('input[name="reason-option"]').forEach(r => { r.onchange = updatePreview; });
    otherBox.oninput = updatePreview;

    dom.closeDialog.showModal();
    // I-26: initial focus goes to the first control (first reason option), not the dialog box
    const firstReason = dom.closeDialog.querySelector('input[name="reason-option"]');
    if (firstReason) firstReason.focus();

    dom.dialogConfirmBtn.onclick = () => {
      const selected = document.querySelector('input[name="reason-option"]:checked');
      if (!selected || currentReason() === '') {
        dom.dialogError.hidden = false;
        dom.dialogFieldset.style.borderColor = 'var(--error)';
        dom.dialogFieldset.style.borderWidth = '3px';
        announce(dom.dialogError.textContent);
        if (selected && selected.value === '__other__') { otherBox.focus(); }
        else { const firstRadio = document.querySelector('input[name="reason-option"]'); if (firstRadio) firstRadio.focus(); }
        return;
      }

      const reason = currentReason();
      dom.closeDialog.close();

      const idx = state.emails.findIndex(e => e.id === email.id);
      if (idx !== -1) {
        const removed = state.emails.splice(idx, 1)[0];
        const record = Object.assign({}, removed, {
          status: `Closed: ${reason}`,
          statusClass: 'closed',
          closeReason: reason
        });
        state.closedEmails.unshift(record);

        // Record for Undo
        state.lastUndo = {
          type: 'close',
          email: removed,
          index: idx,
          reason: reason
        };

        // Update student perspective
        const studentInquiry = state.studentInquiries.find(si => si.id === email.id);
        if (studentInquiry) {
          studentInquiry.status = "Closed";
          studentInquiry.statusLabel = "Closed by Academic Office";
          studentInquiry.statusClass = "closed";
          studentInquiry.statusIcon = ICONS.cross;
          studentInquiry.closeReason = reason;
        }

        renderPendingScreen('banner'); // L-13
        showFeedbackBanner(`Closed with reason "${reason}": ${email.subject}. Student informed.`, true);
        focusBannerControl();
      }
    };

    dom.dialogCancelBtn.onclick = () => {
      dom.closeDialog.close();
      const openBtn = document.getElementById('btn-open-close');
      if (openBtn) openBtn.focus();
    };
  }

  // --- UNDO BUTTON HANDLER (Action Reversal) ---
  dom.undoBtn.addEventListener('click', () => {
    if (!state.lastUndo) return;

    const u = state.lastUndo;
    if (u.type === 'faq-remove') {
      const em = state.emails.find(e => e.id === u.emailId);
      if (em) em.faqGroup = u.groupRef.id;
      u.groupRef.removed = (u.groupRef.removed || []).filter(r => r.emailId !== u.emailId);
      state.lastUndo = null;
      renderRepeatScreen(u.groupRef.id);
      showFeedbackBanner(`Undone: \u201c${faqDetail(em ? em.faqQuestion : '').subject}\u201d is back in the group.`, false);
      focusBannerControl();
      return;
    }
    if (u.type === 'faq-send') {
      u.groupRef.reply = u.replyText; // keep the officer's edits
      const ids = u.moved.map(m => m.email.id);
      state.answeredEmails = state.answeredEmails.filter(e => ids.indexOf(e.id) === -1);
      u.moved.slice().sort((a, b) => a.index - b.index).forEach(m => {
        state.emails.splice(Math.min(m.index, state.emails.length), 0, m.email);
      });
      state.lastUndo = null;
      renderRepeatScreen(u.groupRef.id);
      showFeedbackBanner(`Send undone. The repeated question of ${u.count} students is back so you can change the reply.`, false);
      focusBannerControl();
      return;
    }

    const email = state.lastUndo.email;
    state.emails.splice(state.lastUndo.index, 0, email);
    state.closedEmails = state.closedEmails.filter(c => c.id !== email.id);
    state.answeredEmails = state.answeredEmails.filter(c => c.id !== email.id); // L-11

    // Revert Student perspective
    const studentInquiry = state.studentInquiries.find(si => si.id === email.id);
    if (studentInquiry) {
      studentInquiry.status = "Opened, no reply";
      studentInquiry.statusLabel = "Under Review by Academic Office";
      studentInquiry.statusClass = "opened";
      studentInquiry.statusIcon = ICONS.mailOpen;
      studentInquiry.officeReply = null;
      studentInquiry.closeReason = null;
    }

    const undoneName = email.subject;
    state.lastUndo = null;

    renderPendingScreen('banner'); // L-13
    showFeedbackBanner(`Action undone: "${undoneName}" has been restored to your inbox.`, false);
    focusBannerControl();
  });

  // L-09: lets the officer dismiss the confirmation banner explicitly, now
  // that it no longer disappears on its own after a few seconds.
  if (dom.bannerDismissBtn) {
    dom.bannerDismissBtn.addEventListener('click', () => {
      hideBanner();
      focusHeading(dom.screenContainer.querySelector('h1[id^="heading-"]') ? dom.screenContainer.querySelector('h1[id^="heading-"]').id : 'heading-pending');
    });
  }

  // --- SCREEN 4: FAQS REPEATED QUESTION ---
  function faqDetail(q) {
    return (typeof FAQ_DETAILS !== 'undefined' && FAQ_DETAILS[q]) || { subject: q.replace(/\?$/, ''), firstLine: q };
  }
  function faqSender(q) {
    return (typeof FAQ_SENDERS !== 'undefined' && FAQ_SENDERS[q]) || { name: 'Student', rollNo: '' };
  }
  function renderRepeatScreen(groupId) {
    syncFaqGroups();
    hideBanner(); // L-09
    const group = state.faqGroups.find(g => g.id === groupId) || state.faqGroups[0];
    if (!group) { renderGroupsScreen(); return; }
    state.activeScreen = 'repeat'; onScreen('repeat'); markNav('nav-faqs');
    dom.navFaqs.setAttribute('aria-current', 'page');
    dom.navEmails.removeAttribute('aria-current');

    const count = group.questions.length;

    if (!group.removed) group.removed = [];
    // Only list removed emails that are still waiting in the inbox and not back in a group
    const removedList = group.removed.filter(r => state.emails.some(e => e.id === r.emailId && !e.faqGroup));

    let html = `
      <section aria-labelledby="heading-repeat">
        <div style="margin-bottom: 16px;">
          <a href="#" class="btn-link" id="btn-back-repeat">
            ${ICONS.back}
            <span>Back to emails</span>
          </a>
        </div>

        <!-- Hero Header with Soft Lilac Background -->
        <div class="batch-hero-card">
          <div style="display:flex; align-items:center; gap: 8px; margin-bottom: 6px;">
            <span class="step-pill-badge" style="background-color: var(--moss);">Batch Processor</span>
            <span style="font-size: var(--fs-xs); font-weight: 700; color: var(--lilac-text);">FAQ Group Resolution</span>
          </div>
          <h1 id="heading-repeat" style="font-weight: 700; margin-bottom: 4px; color: var(--ink);">
            Same question from ${count} students
          </h1>
          <p style="color: var(--muted); margin: 0; font-size: var(--fs-body);">
            Inquiry Topic: <strong>\u201c${group.topic}\u201d</strong>
          </p>
        </div>

        <div class="steps-layout">
          <!-- Step 1 Card -->
          <div class="step-card">
            <div class="step-card-header">
              <span class="step-pill-badge">Step 1</span>
              <h2 style="font-weight: 700; margin: 0; color: var(--ink);">
                Check these are the same question
              </h2>
            </div>
            <div class="step-card-body">
              <p style="font-size: var(--fs-xs); color: var(--muted); margin-bottom: 16px;">
                If an inquiry asks something different, remove it to return it to your individual inbox queue.
              </p>
              <div>
                ${group.questions.map((m, i) => {
                  const d = faqDetail(m);
                  return `
                  <div class="faq-question-box">
                    <div class="faq-q-text">
                      <span class="faq-q-subject">${d.subject}</span>
                      <span class="faq-q-first">${d.firstLine}</span>
                    </div>
                    <button type="button" class="btn btn-secondary btn-remove-match" data-index="${i}" aria-label="Remove from this group: ${d.subject}" style="min-height: 36px; padding: 4px 12px; font-size: var(--fs-xs);">
                      ${ICONS.cross}
                      <span>Remove from this group</span>
                    </button>
                  </div>`;
                }).join('')}
              </div>
              ${removedList.length ? `
              <div class="removed-section" id="removed-section">
                <h3 id="heading-removed" class="removed-heading">Removed (${removedList.length})</h3>
                <p class="removed-help">These went back to your Emails list. Add one back if it was removed by mistake.</p>
                ${removedList.map(r => {
                  const d = faqDetail(r.q);
                  return `
                  <div class="faq-question-box faq-removed-box">
                    <div class="faq-q-text">
                      <span class="faq-q-subject">${d.subject}</span>
                    </div>
                    <button type="button" class="btn btn-secondary btn-restore-match" data-emailid="${r.emailId}" aria-label="Add back to this group: ${d.subject}" style="min-height: 36px; padding: 4px 12px; font-size: var(--fs-xs);">
                      ${ICONS.undo}
                      <span>Add back to group</span>
                    </button>
                  </div>`;
                }).join('')}
              </div>` : ''}
            </div>
          </div>

          <!-- Step 2 & 3 Column -->
          <div style="display:flex; flex-direction:column; gap: 24px;">
            <!-- Step 2 Card -->
            <div class="step-card">
              <div class="step-card-header">
                <span class="step-pill-badge">Step 2</span>
                <h2 style="font-weight: 700; margin: 0; color: var(--ink);">
                  Where it is already answered
                </h2>
              </div>
              <div class="step-card-body">
                <div class="faq-citation-callout">
                  <div style="font-weight: 700; color: var(--moss); margin-bottom: 4px;">${group.source}</div>
                  <div style="color: var(--ink);"><em>${group.sourceText}</em></div>
                </div>
              </div>
            </div>

            <!-- Step 3 Card -->
            <div class="step-card">
              <div class="step-card-header" style="justify-content:space-between;">
                <div style="display:flex; align-items:center; gap: 10px;">
                  <span class="step-pill-badge">Step 3</span>
                  <h2 style="font-weight: 700; margin: 0; color: var(--ink);">
                    One reply for everyone
                  </h2>
                </div>
                <button type="button" class="btn-link" id="btn-clear-broadcast" style="font-size: var(--fs-xs); text-decoration: underline;">
                  <span id="clear-broadcast-icon">${ICONS.clear}</span>
                  <span id="clear-broadcast-label">Clear text and write my own</span>
                </button>
              </div>
              <div class="step-card-body">
                <p class="shared-summary" id="shared-summary">All ${count} students are asking: <strong>\u201c${group.topic}\u201d</strong></p>
                <label for="broadcast-reply" style="display:block; font-weight: 700; margin-bottom: 6px; font-size: var(--fs-sm); color: var(--ink);">
                  Reply sent to each student in this batch:
                </label>
                <textarea 
                  id="broadcast-reply" 
                  class="reply-textarea" 
                  rows="4"
                >${group.reply}</textarea>

                <button type="button" class="btn" id="btn-send-all" style="width:100%; margin-top: 10px;" aria-describedby="send-all-hint">
                  ${ICONS.send}
                  <span>Send to all ${count} students</span>
                </button>
                <p id="send-all-hint" class="send-all-hint" hidden>Write a reply above to turn on Send. Nothing is sent until you confirm the list of students.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;

    dom.screenContainer.innerHTML = html;
    updateBadges(); // L-12
    focusHeading('heading-repeat'); // L-13

    document.getElementById('btn-back-repeat').addEventListener('click', (e) => {
      e.preventDefault();
      renderGroupsScreen();
    });

    // Clear broadcast box on demand
    const clearBroadcastBtn = document.getElementById('btn-clear-broadcast');
    const broadcastTextarea = document.getElementById('broadcast-reply');
    const sendAllBtn = document.getElementById('btn-send-all');
    const sendAllHint = document.getElementById('send-all-hint');

    // L-04: Send to all stays off while the reply box is empty
    function syncSendAllState() {
      const empty = broadcastTextarea.value.trim() === '';
      sendAllBtn.disabled = empty;
      sendAllHint.hidden = !empty;
    }
    broadcastTextarea.addEventListener('input', syncSendAllState);
    // I-19: the button says what it clears, and can bring the text back
    const clearLabel = document.getElementById('clear-broadcast-label');
    const clearIcon = document.getElementById('clear-broadcast-icon');
    let savedReply = null;
    function syncClearBtn() {
      const restoreMode = savedReply !== null && broadcastTextarea.value.trim() === '';
      clearLabel.textContent = restoreMode ? 'Restore the text that was cleared' : 'Clear text and write my own';
      clearIcon.innerHTML = restoreMode ? ICONS.undo : ICONS.clear;
      clearBroadcastBtn.dataset.mode = restoreMode ? 'restore' : 'clear';
    }
    broadcastTextarea.addEventListener('input', syncClearBtn);
    clearBroadcastBtn.addEventListener('click', () => {
      if (clearBroadcastBtn.dataset.mode === 'restore') {
        broadcastTextarea.value = savedReply;
        savedReply = null;
        announce('Suggested text restored.');
      } else {
        savedReply = broadcastTextarea.value;
        broadcastTextarea.value = '';
        announce('Text cleared. Use Restore the text that was cleared to bring it back.');
      }
      syncClearBtn();
      syncSendAllState();
      broadcastTextarea.focus();
    });
    syncSendAllState();
    syncClearBtn();

    // I-07: the email is a real inbox email, so removing it just takes it out of the
    // group. It keeps its real sender and stays in Emails. Listed under "Removed (n)".
    document.querySelectorAll('.btn-remove-match').forEach(b => {
      b.addEventListener('click', () => {
        const idx = parseInt(b.dataset.index, 10);
        const q = group.questions[idx];
        const email = state.emails.find(e => e.faqGroup === group.id && e.faqQuestion === q);
        if (!email) return;
        const d = faqDetail(q);
        email.faqGroup = null;
        group.removed.push({ q, emailId: email.id });
        state.lastUndo = { type: 'faq-remove', groupRef: group, emailId: email.id };
        syncFaqGroups();
        if (group.questions.length === 0) {
          renderGroupsScreen();
        } else {
          renderRepeatScreen(group.id);
        }
        showFeedbackBanner(`\u201c${d.subject}\u201d moved from this group back to Emails. ${group.questions.length} left in this group.`, true);
        focusBannerControl(); // L-13
      });
    });

    document.querySelectorAll('.btn-restore-match').forEach(b => {
      b.addEventListener('click', () => {
        const emailId = parseInt(b.dataset.emailid, 10);
        const r = group.removed.find(x => x.emailId === emailId);
        const email = state.emails.find(e => e.id === emailId);
        if (!r || !email) return;
        email.faqGroup = group.id;
        group.removed = group.removed.filter(x => x.emailId !== emailId);
        state.lastUndo = null;
        renderRepeatScreen(group.id);
        showFeedbackBanner(`\u201c${faqDetail(r.q).subject}\u201d added back to this group. ${group.questions.length} in this group.`, false);
        focusBannerControl();
      });
    });

    // L-04: show who will receive the reply and ask before sending
    const sendAllDialog = document.getElementById('send-all-dialog');
    sendAllBtn.addEventListener('click', () => {
      if (broadcastTextarea.value.trim() === '') { syncSendAllState(); return; }
      document.getElementById('send-all-count').textContent = group.questions.length;
      document.getElementById('send-all-list').innerHTML = group.questions.map(q => {
        const who = (typeof FAQ_SENDERS !== 'undefined' && FAQ_SENDERS[q]) || { name: 'Student', rollNo: '' };
        return `<li><strong>${who.name}</strong>${who.rollNo ? ' (' + who.rollNo + ')' : ''}<span class="send-all-subject">\u201c${q}\u201d</span></li>`;
      }).join('');
      sendAllDialog.showModal();
      document.getElementById('btn-send-all-cancel').focus();
    });

    document.getElementById('btn-send-all-cancel').onclick = () => {
      sendAllDialog.close();
      sendAllBtn.focus();
    };

    document.getElementById('btn-send-all-confirm').onclick = () => {
      sendAllDialog.close();
      sendAllBtn.innerHTML = `<span class="spinner" aria-hidden="true"></span> Sending to ${count} students...`;
      sendAllBtn.disabled = true;

      const sentText = broadcastTextarea.value;
      setTimeout(() => {
        // The group's emails are answered: they leave the waiting list and go to Answered
        const moved = [];
        state.emails.forEach((e, i) => { if (e.faqGroup === group.id) moved.push({ email: e, index: i }); });
        moved.forEach(m => {
          state.answeredEmails.unshift(Object.assign({}, m.email, { status: 'Answered', statusClass: 'answered', replyText: sentText }));
        });
        state.emails = state.emails.filter(e => e.faqGroup !== group.id);
        // I-04: sending can be undone from the banner
        state.lastUndo = { type: 'faq-send', groupRef: group, moved, replyText: sentText, count };
        renderPendingScreen('banner'); // L-13
        showFeedbackBanner(`One reply sent to ${count} students. Batch resolved.`, true);
        focusBannerControl();
      }, 600);
    };
  }

  // --- REPEATED QUESTIONS OVERVIEW (officer FAQs tab) ---
  function renderGroupsScreen() {
    syncFaqGroups();
    hideBanner(); // L-09
    state.activeScreen = 'groups'; onScreen('groups'); markNav('nav-faqs');
    const gs = state.faqGroups;
    dom.screenContainer.innerHTML = `
      <section aria-labelledby="heading-groups">
        <h1 id="heading-groups" style="font-weight: 700; margin-bottom: 6px;">Repeated questions (${gs.length})</h1>
        <p style="color: var(--muted); margin-bottom: 24px; font-size: var(--fs-body);">Emails that ask the same thing. Answer each group once.</p>
        ${gs.length === 0 ? '<p style="padding: 24px 0; color: var(--muted);">No repeated questions right now.</p>' : gs.map(g => `
          <div class="repeated-group-card" role="region" aria-label="${g.short}">
            <div>
              <h2 style="font-weight: 700; margin-bottom: 4px;">${g.short}</h2>
              <p style="color: var(--muted); margin: 0; font-size: var(--fs-sm);">${g.questions.length} students &bull; Already answered in ${g.where}.</p>
            </div>
            <button type="button" class="btn btn-goto-group" data-group="${g.id}" aria-label="Review and answer all at once: ${g.short}"><span>Review and answer all at once</span></button>
          </div>`).join('')}
      </section>`;
    updateBadges();
    focusHeading('heading-groups'); // L-13
    document.querySelectorAll('.btn-goto-group').forEach(btn => btn.addEventListener('click', () => { renderRepeatScreen(btn.dataset.group); }));
  }

  // --- STUDENT: CAMPUS FAQS ---
  // Way out of the FAQ page: opens the student's own email app with a ready-to-send message.
  // The address is the prototype's placeholder office address; swap in the real one before use.
  const OFFICE_EMAIL = 'academic.office@nu.edu.pk';
  function officeMailtoLink() {
    const subject = 'Question from Hassan Ali (22K-4102)';
    const body = 'Dear Academic Office,\n\n[Write your question here]\n\nRegards,\nHassan Ali\n22K-4102, Batch 22';
    return 'mailto:' + OFFICE_EMAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  }
  function officeMailButton() {
    return `<button type="button" class="btn btn-compose">${ICONS.send}<span>Write to the Academic Office</span></button>`;
  }

  // --- STUDENT: WRITE TO THE OFFICE (simulated mail window, nothing is really sent) ---
  function renderStudentComposeScreen() {
    hideBanner();
    state.activeScreen = 'student-compose'; onScreen('student-compose'); markNav('nav-student-faqs');
    const d = state.compose;
    const esc = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
    dom.screenContainer.innerHTML = `
      <section aria-labelledby="heading-compose">
        <div style="margin-bottom: 16px;">
          <a href="#" class="btn-link" id="btn-back-faqs">${ICONS.back}<span>Back to Campus FAQs</span></a>
        </div>
        <h1 id="heading-compose">Write to the Academic Office</h1>
        <p style="color: var(--muted); margin: 4px 0 20px 0;">Check the FAQs first. If your question is not there, send it here.</p>

        <div class="mail-window">
          <div class="mail-window-bar">
            <strong>New message</strong>
            <span class="mail-sim-tag">Simulated mail window. Nothing is really sent.</span>
          </div>
          <form id="compose-form" class="mail-window-body" onsubmit="return false;">
            <div class="mail-row"><span class="mail-row-label">From</span><span>22k-4102@nu.edu.pk</span></div>
            <div class="mail-row"><span class="mail-row-label">To</span><span>${OFFICE_EMAIL}</span></div>
            <label for="compose-subject" class="login-label" style="margin-top: 14px;">Subject</label>
            <input id="compose-subject" class="search-input" style="max-width:none" type="text" value="${esc(d.subject)}" autocomplete="off">
            <label for="compose-body" class="login-label">Your question</label>
            <textarea id="compose-body" class="reply-textarea" rows="6" placeholder="Write what you need. Add the course, date and your roll number if they matter.">${esc(d.body)}</textarea>
            <p class="mail-signature">Regards,<br>Hassan Ali<br>22K-4102, Batch 22</p>
            <p id="compose-hint" class="send-all-hint" hidden>Write your question above to turn on Send.</p>
            <div style="display:flex; gap: 12px; align-items:center; flex-wrap:wrap; margin-top: 16px;">
              <button type="button" class="btn" id="btn-compose-send">${ICONS.send}<span>Send</span></button>
              <button type="button" class="btn btn-secondary" id="btn-compose-discard"><span>Discard draft</span></button>
              <a class="btn-link" href="${officeMailtoLink()}">Open in my own email app instead</a>
            </div>
          </form>
        </div>
      </section>`;
    focusHeading('heading-compose');
    const sub = document.getElementById('compose-subject');
    const body = document.getElementById('compose-body');
    const send = document.getElementById('btn-compose-send');
    const hint = document.getElementById('compose-hint');
    const sync = () => {
      state.compose.subject = sub.value; state.compose.body = body.value; // the draft is kept if the student goes back
      const empty = body.value.trim() === '';
      send.disabled = empty; hint.hidden = !empty;
    };
    sub.addEventListener('input', sync); body.addEventListener('input', sync); sync();
    document.getElementById('btn-back-faqs').addEventListener('click', e => { e.preventDefault(); renderStudentFaqScreen(); });
    document.getElementById('btn-compose-discard').addEventListener('click', () => {
      state.compose = { subject: 'Question from Hassan Ali (22K-4102)', body: '' };
      renderStudentFaqScreen();
      showFeedbackBanner('Draft discarded.', false);
    });
    send.addEventListener('click', () => {
      if (send.disabled) return;
      send.innerHTML = `<span class="spinner" aria-hidden="true"></span> Sending...`;
      send.disabled = true;
      setTimeout(() => { renderStudentSentScreen(); }, 600);
    });
  }

  function renderStudentSentScreen() {
    hideBanner();
    state.activeScreen = 'student-sent'; onScreen('student-sent'); markNav('nav-student-faqs');
    state.compose = { subject: 'Question from Hassan Ali (22K-4102)', body: '' };
    dom.screenContainer.innerHTML = `
      <section class="empty-card" aria-labelledby="heading-sent">
        <div class="empty-icon" aria-hidden="true">${ICONS.check}</div>
        <h1 id="heading-sent">Message sent</h1>
        <p style="font-weight:700; margin: 6px 0;">Your question is on its way to the Academic Office.</p>
        <p style="color: var(--muted); margin-bottom: 24px;">This is a simulated mail window, so nothing was really sent. A real message would go to ${OFFICE_EMAIL}.</p>
        <div style="display:flex; gap: 12px; justify-content:center; flex-wrap:wrap;">
          <button type="button" class="btn" id="btn-sent-faqs"><span>Back to Campus FAQs</span></button>
          <button type="button" class="btn btn-secondary" id="btn-sent-inquiries"><span>Go to My Inquiries</span></button>
        </div>
      </section>`;
    focusHeading('heading-sent');
    document.getElementById('btn-sent-faqs').addEventListener('click', () => renderStudentFaqScreen());
    document.getElementById('btn-sent-inquiries').addEventListener('click', () => renderStudentPortalScreen());
  }

  function renderStudentFaqScreen() {
    hideBanner(); // L-09
    state.activeScreen = 'student-faqs'; onScreen('student-faqs'); markNav('nav-student-faqs');
    const q = state.faqQuery.trim().toLowerCase();
    const items = CAMPUS_FAQS.filter(f => !q || q.split(/\s+/).filter(Boolean).every(w => (f.q + ' ' + f.a).toLowerCase().indexOf(w) !== -1));
    dom.screenContainer.innerHTML = `
      <section aria-labelledby="heading-student-faqs">
        <h1 id="heading-student-faqs" style="font-weight: 700; margin-bottom: 6px;">Campus FAQs</h1>
        <p style="color: var(--muted); margin-bottom: 20px; font-size: var(--fs-body);">Quick answers to questions the Academic Office gets most. Check here before you send an email.</p>
        <div class="search-row">
          <label for="faq-search" class="search-label">Search the FAQs</label>
          <input type="search" id="faq-search" class="search-input" autocomplete="off" placeholder="For example: transcript" value="${state.faqQuery.replace(/"/g, '&quot;')}" aria-describedby="faq-status">
          <p id="faq-status" class="search-status" role="status">${items.length} of ${CAMPUS_FAQS.length} questions shown</p>
        </div>
        <div class="faq-list">
          ${items.length === 0 ? `<div class="faq-no-match"><p>No question matches. Try a different word, or write to the Academic Office.</p>${officeMailButton()}</div>` : items.map(f => `
            <details class="faq-item"><summary>${f.q}</summary><p>${f.a}</p></details>`).join('')}
        </div>
        <div class="faq-contact">
          <p class="faq-contact-text"><strong>Cannot find your answer?</strong> Write to the Academic Office. Your name and roll number are filled in for you.</p>
          ${officeMailButton()}
        </div>
      </section>`;
    focusHeading('heading-student-faqs'); // L-13
    document.querySelectorAll('.btn-compose').forEach(b => b.addEventListener('click', renderStudentComposeScreen));
    const fs = document.getElementById('faq-search');
    fs.addEventListener('input', () => {
      state.faqQuery = fs.value;
      const pos = fs.selectionStart;
      renderStudentFaqScreen();
      const again = document.getElementById('faq-search');
      again.focus();
      try { again.setSelectionRange(pos, pos); } catch (err) {}
    });
  }

  // --- SCREEN 5: EMPTY STATE ---
  function renderEmptyScreen() {
    hideBanner(); // L-09
    state.activeScreen = 'empty'; onScreen('empty'); markNav('nav-emails');
    let html = `
      <section class="empty-card" aria-labelledby="heading-empty">
        <div class="empty-icon" aria-hidden="true">
          ${ICONS.check}
        </div>
        <h1 id="heading-empty" style="font-weight: 700; margin-bottom: 6px;">
          Waiting for your reply (0)
        </h1>
        <p style="font-size: var(--fs-h2); font-weight: 700; margin-bottom: 4px;">
          Nothing is waiting for a reply.
        </p>
        <p style="color: var(--muted); margin-bottom: 24px; font-size: var(--fs-sm);">
          Every student email has been answered or closed with an official reason.
        </p>
        <button type="button" class="btn" id="btn-reset-demo">
          ${ICONS.undo}
          <span>Reset demo data</span>
        </button>
      </section>
    `;

    dom.screenContainer.innerHTML = html;
    updateBadges();
    focusHeading('heading-empty'); // L-13

    document.getElementById('btn-reset-demo').addEventListener('click', () => {
      state.emails = makeAllEmails();
      state.closedEmails = [];
      state.answeredEmails = []; // L-11
      state.faqGroupDefs = makeFaqGroups();
      syncFaqGroups();
      renderPendingScreen('banner'); // L-13
      showFeedbackBanner('Demo data has been reset to initial queue.', false);
      focusBannerControl();
    });
  }

  // --- INITIALIZE NAVIGATION & ROLE EVENTS ---
  function initEvents() {
    // Role switcher events
    document.getElementById('login-form').addEventListener('submit', attemptLogin);
    document.getElementById('login-show').addEventListener('change', ev => { document.getElementById('login-pass').type = ev.target.checked ? 'text' : 'password'; });
    // Landing: choosing a role fills in the username and moves to the password
    document.querySelectorAll('[data-role-user]').forEach(b => b.addEventListener('click', () => {
      document.getElementById('login-user').value = b.dataset.roleUser;
      document.getElementById('login-pass').value = '';
      document.getElementById('login-error').hidden = true;
      document.getElementById('login-pass').focus();
    }));
    const acctBtn = document.getElementById('btn-account');
    acctBtn.addEventListener('click', () => {
      const m = document.getElementById('account-menu');
      m.hidden = !m.hidden;
      acctBtn.setAttribute('aria-expanded', String(!m.hidden));
      if (!m.hidden) document.getElementById('menu-settings').focus();
    });
    document.addEventListener('click', ev => { if (!ev.target.closest('#account-wrap')) closeAccountMenu(); });
    document.getElementById('menu-settings').addEventListener('click', () => { closeAccountMenu(); renderSettingsScreen(); });
    document.getElementById('menu-logout').addEventListener('click', () => showLogin(''));
    document.getElementById('menu-switch').addEventListener('click', () => showLogin(state.role === 'academic' ? 'student' : 'admin'));
    document.getElementById('nav-settings').addEventListener('click', renderSettingsScreen);
    document.getElementById('nav-student-settings').addEventListener('click', renderSettingsScreen);

    // Academic Sidebar
    dom.navEmails.addEventListener('click', () => {
      hideBanner();
      state.activeFilter = 'all';
      state.timeFilter = 'any';
      renderPendingScreen();
      toTop();
    });

    dom.navFaqs.addEventListener('click', () => {
      hideBanner();
      renderGroupsScreen();
      toTop();
    });

    // Student Sidebar
    dom.navStudentInquiries.addEventListener('click', () => {
      renderStudentPortalScreen();
      toTop();
    });
    document.getElementById('nav-student-faqs').addEventListener('click', () => { renderStudentFaqScreen(); toTop(); });

    document.getElementById('brand-link').addEventListener('click', (e) => {
      e.preventDefault();
      if (!state.user) return;
      hideBanner();
      setRole(state.user);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeAccountMenu();
      if (e.key === 'Escape' && dom.closeDialog.open) {
        dom.closeDialog.close();
      }
    });
  }

  // --- BOOTSTRAP ---
  function boot() {
    initPreloader();
    initEvents();
    // Everyone starts at the sign-in screen
    document.body.classList.add('logged-out');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }

})();
