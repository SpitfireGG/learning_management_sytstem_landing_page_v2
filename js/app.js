/* ============================================================
   NAATI EXCELLENCE ACADEMY — interactions & content
   ============================================================ */
(function(){
  "use strict";
  const $  = (s, r=document) => r.querySelector(s);
  const $$ = (s, r=document) => [...r.querySelectorAll(s)];

  /* ---------- Header solidify ---------- */
  const head = $('#head');
  const onScroll = () => head.classList.toggle('solid', window.scrollY > 24);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive:true });

  /* ---------- Reveal on scroll ---------- */
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold:.12, rootMargin:'0px 0px -8% 0px' });
  const observeReveals = () => $$('.reveal:not(.in)').forEach(el=>io.observe(el));

  /* ---------- Animated counters ---------- */
  const fmt = (n, dec) => dec ? n.toFixed(dec) : Math.round(n).toLocaleString('en-US');
  const countIO = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(!e.isIntersecting) return;
      const el = e.target;
      const target = parseFloat(el.dataset.count);
      const dec = parseInt(el.dataset.decimals||'0',10);
      const suf = el.dataset.suffix||'';
      const dur = 1600; const t0 = performance.now();
      const tick = (t)=>{
        const p = Math.min(1,(t-t0)/dur);
        const eased = 1-Math.pow(1-p,3);
        el.innerHTML = fmt(target*eased, dec) + (suf?`<span class="suf">${suf}</span>`:'');
        if(p<1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      countIO.unobserve(el);
    });
  }, { threshold:.6 });
  $$('[data-count]').forEach(el=>countIO.observe(el));

  /* ---------- Icons ---------- */
  const ic = {
    play:'<svg viewBox="0 0 16 16" fill="none"><path d="M5 3l8 5-8 5V3Z" fill="currentColor"/></svg>',
    arrow:'<svg viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    clock:'<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="2"/><path d="M12 7v5l3 2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    book:'<svg viewBox="0 0 24 24" fill="none"><path d="M4 5a2 2 0 012-2h6v16H6a2 2 0 00-2 2V5Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M20 5a2 2 0 00-2-2h-6v16h6a2 2 0 012 2V5Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
    star:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.9 6 6.6.6-5 4.4 1.5 6.4L12 16.9 5.9 19.4 7.4 13l-5-4.4 6.6-.6L12 2Z"/></svg>',
    heart:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 21S4 14.5 4 8.8A4.8 4.8 0 0112 6a4.8 4.8 0 018 2.8C20 14.5 12 21 12 21Z"/></svg>',
  };

  /* ---------- Courses ---------- */
  const courses = [
    { cat:'lang',   tag:'NAATI CCL',  tagc:'coral', title:'NAATI CCL Complete Mastery', lessons:42, hours:18, rating:4.9, now:'$249', was:'$390' },
    { cat:'test',   tag:'PTE',        tagc:'honey', title:'PTE Academic — 79+ Booster',  lessons:36, hours:22, rating:4.8, now:'$199', was:'$320' },
    { cat:'tech',   tag:'Coding',     tagc:'leaf',  title:'Full-Stack Web Development',  lessons:88, hours:64, rating:4.9, now:'$349', was:'$520' },
    { cat:'biz',    tag:'Finance',    tagc:'coral', title:'Bookkeeping & Xero Essentials', lessons:30, hours:16, rating:4.7, now:'$179', was:'$260' },
    { cat:'lang',   tag:'Languages',  tagc:'honey', title:'Conversational Mandarin A1–A2', lessons:48, hours:26, rating:4.8, now:'$159', was:'$240' },
    { cat:'design', tag:'Creative',   tagc:'leaf',  title:'UI/UX Design from Scratch',   lessons:54, hours:32, rating:4.9, now:'$289', was:'$430' },
    { cat:'test',   tag:'IELTS',      tagc:'coral', title:'IELTS Band 7+ Intensive',     lessons:40, hours:24, rating:4.8, now:'$189', was:'$300' },
    { cat:'biz',    tag:'Business',   tagc:'honey', title:'Digital Marketing Launchpad', lessons:46, hours:28, rating:4.7, now:'$229', was:'$340' },
  ];
  const courseGrid = $('#courseGrid');
  function renderCourses(filter='all'){
    const list = courses.filter(c=>filter==='all'||c.cat===filter);
    courseGrid.innerHTML = list.map((c,i)=>`
      <article class="course reveal" data-d="${(i%4)+1}">
        <div class="course-top">
          <image-slot id="course-${c.cat}-${i}" placeholder="${c.tag} cover" shape="rect"></image-slot>
          <span class="cat chip chip-${c.tagc}">${c.tag}</span>
          <span class="fav">${ic.heart}</span>
        </div>
        <div class="course-body">
          <h3>${c.title}</h3>
          <div class="meta">
            <span>${ic.book} ${c.lessons} lessons</span>
            <span>${ic.clock} ${c.hours}h</span>
            <span style="color:var(--honey)">${ic.star} ${c.rating}</span>
          </div>
          <div class="course-foot">
            <div class="price"><span class="now">${c.now}</span><span class="was">${c.was}</span></div>
            <a href="#" class="enroll">Enrol ${ic.arrow}</a>
          </div>
        </div>
      </article>`).join('');
    if(window.customElements) window.customElements.upgrade(courseGrid);
    observeReveals();
  }
  renderCourses();
  $('#courseTabs').addEventListener('click', e=>{
    const t = e.target.closest('.tab'); if(!t) return;
    $$('.tab').forEach(x=>x.classList.remove('on'));
    t.classList.add('on');
    renderCourses(t.dataset.cat);
  });

  /* ---------- Testimonials ---------- */
  const testi = [
    { n:'Priya NADKARNI', r:'NAATI CCL · Passed', g:'linear-gradient(135deg,#E1633A,#EFA73A)', q:'I passed NAATI CCL on my first attempt and claimed my 5 PR points. The mock tests felt exactly like the real thing — that made all the difference.' },
    { n:'James Whitfield', r:'Web Development', g:'linear-gradient(135deg,#5E7E5C,#9bbf86)', q:'Went from zero to landing a junior dev role in four months. The tutors actually reply, the projects are real, and the pacing fit around my job.' },
    { n:'Mei Ling Tan',    r:'PTE · 90/90', g:'linear-gradient(135deg,#C44F2A,#E1633A)', q:'Scored a perfect 90 in PTE after just six weeks. The feedback on my speaking tasks was specific and genuinely useful, not generic.' },
    { n:'Arjun Mehta',     r:'Digital Marketing', g:'linear-gradient(135deg,#7A6557,#caa98f)', q:'Best money I have spent on upskilling. Clear, no fluff, and I could study on the train. Already applying what I learned at work.' },
    { n:'Sofia Rossi',     r:'UI/UX Design', g:'linear-gradient(135deg,#EFA73A,#f3c97a)', q:'The design course gave me a portfolio I am proud of. NAATI EXCELLENCE ACADEMY made something intimidating feel completely doable.' },
    { n:'Daniel Okoye',    r:'IELTS · Band 8', g:'linear-gradient(135deg,#5E7E5C,#7fa07c)', q:'Friendly, structured and supportive from day one. I hit Band 8 and felt ready walking into the test centre. Highly recommend.' },
  ];
  $('#testiRow').innerHTML = testi.map((t,i)=>`
    <article class="t-card reveal" data-d="${(i%3)+1}">
      <div class="quote-mark">&ldquo;</div>
      <div class="stars">${ic.star.repeat(5)}</div>
      <p>${t.q}</p>
      <div class="t-foot">
        <div class="av" style="background:${t.g}"></div>
        <div><div class="nm">${t.n}</div><div class="ro">${t.r}</div></div>
        <span class="badge chip" style="font-size:.7rem">✓ Verified</span>
      </div>
    </article>`).join('');

  /* ---------- FAQ ---------- */
  const faqs = [
    { q:'Do I need any experience to start?', a:'Not at all. Most courses begin from absolute fundamentals and build up gradually. During onboarding we assess your current level and recommend the right starting point.' },
    { q:'How does NAATI CCL help me get PR points?', a:'Passing the NAATI CCL test earns you 5 points toward Australian permanent residency under the skilled migration program. Our course is built specifically to get you over the line on the first attempt.' },
    { q:'Can I learn at my own pace?', a:'Yes. Every course is self-paced with lifetime access, and you can mix in live classes whenever you want extra guidance. Pick up exactly where you left off on any device.' },
    { q:'What if I am not satisfied with a course?', a:'We offer a 7-day no-questions-asked refund on every paid course. If it is not the right fit, you get your money back — no hassle.' },
    { q:'Are the tutors actually qualified?', a:'Every course is created and taught by accredited, industry-experienced instructors. NAATI CCL and PTE courses are led by certified language professionals.' },
    { q:'Do you offer support if I get stuck?', a:'Absolutely. You get tutor Q&A, a learner community, and a support team that replies within a few hours, 7 days a week.' },
  ];
  $('#faqList').innerHTML = faqs.map((f,i)=>`
    <div class="qa reveal" data-d="${Math.min(i,3)}">
      <button class="qa-q" aria-expanded="false">
        ${f.q}
        <span class="tog"><svg viewBox="0 0 16 16" fill="none"><path d="M8 3v10M3 8h10" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></span>
      </button>
      <div class="qa-a"><div><p>${f.a}</p></div></div>
    </div>`).join('');
  $('#faqList').addEventListener('click', e=>{
    const btn = e.target.closest('.qa-q'); if(!btn) return;
    const qa = btn.parentElement;
    const open = qa.classList.contains('open');
    $$('.qa').forEach(x=>{ x.classList.remove('open'); x.querySelector('.qa-q').setAttribute('aria-expanded','false'); });
    if(!open){ qa.classList.add('open'); btn.setAttribute('aria-expanded','true'); }
  });

  /* ---------- Blogs ---------- */
  const blogs = [
    { tag:'NAATI CCL', date:'May 24, 2026', read:'6 min', title:'Is NAATI CCL Hard? An Honest 2026 Difficulty Guide', ex:'What to really expect on test day — and the study habits that separate a pass from a fail.' },
    { tag:'PTE', date:'May 18, 2026', read:'8 min', title:'PTE Exam Dates 2026: The Complete Booking Guide', ex:'Everything about scheduling, availability and how to lock in your ideal test window.' },
    { tag:'Study Tips', date:'May 11, 2026', read:'5 min', title:'How to Use Free Practice Tests Effectively', ex:'Mock tests are gold — if you use them right. Here is the method our top learners swear by.' },
  ];
  $('#blogGrid').innerHTML = blogs.map((b,i)=>`
    <article class="blog reveal" data-d="${i+1}">
      <image-slot id="blog-${i}" placeholder="Article cover" shape="rect"></image-slot>
      <div class="blog-body">
        <div class="b-meta"><span class="chip chip-coral" style="font-size:.7rem">${b.tag}</span><span>${b.date}</span><span>·</span><span>${b.read} read</span></div>
        <h3>${b.title}</h3>
        <p>${b.ex}</p>
        <a href="#" class="link-arrow">Read more ${ic.arrow}</a>
      </div>
    </article>`).join('');

  /* ---------- Videos ---------- */
  const vids = [
    { tag:'Guide', title:'How to Log In to the NAATI EXCELLENCE ACADEMY Portal' },
    { tag:'Tips',  title:'Top 5 NAATI CCL Mistakes to Avoid' },
    { tag:'Format',title:'NAATI CCL Test Format, Fully Explained' },
  ];
  $('#vidGrid').innerHTML = vids.map((v,i)=>`
    <div class="vid reveal" data-d="${i+1}">
      <image-slot id="vid-${i}" placeholder="Video thumbnail" shape="rect"></image-slot>
      <span class="vtag chip chip-honey" style="font-size:.7rem">${v.tag}</span>
      <span class="play">${ic.play}</span>
      <div class="vtitle">${v.title}</div>
    </div>`).join('');

  /* ---------- Flags marquee ---------- */
  const flags = {
    'Australia':'<rect width="34" height="24" fill="#0a2a6b"/><path d="M0 0h17v12H0z" fill="#0a2a6b"/><path d="M0 0l8 5M9 0L0 6" stroke="#fff" stroke-width="2"/><circle cx="24" cy="8" r="1.4" fill="#fff"/><circle cx="27" cy="14" r="1.4" fill="#fff"/><circle cx="22" cy="17" r="1" fill="#fff"/>',
    'India':'<rect width="34" height="8" fill="#ff9933"/><rect y="8" width="34" height="8" fill="#fff"/><rect y="16" width="34" height="8" fill="#138808"/><circle cx="17" cy="12" r="2.4" fill="none" stroke="#0a3b8c" stroke-width="1"/>',
    'China':'<rect width="34" height="24" fill="#de2910"/><path d="M7 5l1 2.4 2.4.1-1.9 1.5.7 2.3L7 10l-2.2 1.4.7-2.3L3.6 7.5 6 7.4 7 5Z" fill="#ffde00"/><circle cx="13" cy="4" r=".9" fill="#ffde00"/><circle cx="15" cy="7" r=".9" fill="#ffde00"/><circle cx="15" cy="11" r=".9" fill="#ffde00"/><circle cx="13" cy="14" r=".9" fill="#ffde00"/>',
    'Nepal':'<rect width="34" height="24" fill="#003893"/><path d="M2 2h18l-10 9h8l-12 11V2Z" fill="#dc143c" stroke="#fff" stroke-width="1.2"/>',
    'Vietnam':'<rect width="34" height="24" fill="#da251d"/><path d="M17 6l1.5 4.5H23l-3.7 2.8 1.4 4.5L17 15l-3.7 2.8 1.4-4.5L11 10.5h4.5L17 6Z" fill="#ff0"/>',
    'Iran':'<rect width="34" height="8" fill="#239f40"/><rect y="8" width="34" height="8" fill="#fff"/><rect y="16" width="34" height="8" fill="#da0000"/>',
    'Philippines':'<rect width="34" height="12" fill="#0038a8"/><rect y="12" width="34" height="12" fill="#ce1126"/><path d="M0 0l13 12L0 24z" fill="#fff"/><circle cx="4" cy="12" r="2" fill="#fcd116"/>',
    'Pakistan':'<rect width="34" height="24" fill="#01411c"/><rect width="9" height="24" fill="#fff"/><path d="M24 7a5 5 0 100 10 6 6 0 110-10Z" fill="#fff"/><path d="M27 9l.6 1.7 1.7.1-1.4 1 .5 1.6-1.4-1-1.4 1 .5-1.6-1.4-1 1.7-.1L27 9Z" fill="#fff"/>',
    'United Kingdom':'<rect width="34" height="24" fill="#012169"/><path d="M0 0l34 24M34 0L0 24" stroke="#fff" stroke-width="4"/><path d="M0 0l34 24M34 0L0 24" stroke="#c8102e" stroke-width="2"/><path d="M17 0v24M0 12h34" stroke="#fff" stroke-width="6"/><path d="M17 0v24M0 12h34" stroke="#c8102e" stroke-width="3"/>',
    'Brazil':'<rect width="34" height="24" fill="#009b3a"/><path d="M17 3l14 9-14 9L3 12z" fill="#fedf00"/><circle cx="17" cy="12" r="4.5" fill="#002776"/>',
  };
  const flagItem = (name) => `<span class="flag"><span class="fl"><svg viewBox="0 0 34 24" width="34" height="24">${flags[name]}</svg></span>${name}</span>`;
  const names = Object.keys(flags);
  const set = names.map(flagItem).join('');
  $('#flagTrack').innerHTML = set + set;

  /* ---------- Consultation form ---------- */
  $('#consultForm').addEventListener('submit', e=>{
    e.preventDefault();
    $('#consult').classList.add('sent');
  });

  /* ---------- Zoom toggle ---------- */
  const zoomTog = document.getElementById('zoomTog');
  zoomTog.addEventListener('click', ()=>{
    document.documentElement.classList.toggle('zoomed');
    zoomTog.textContent = document.documentElement.classList.contains('zoomed') ? '150%' : '100%';
    zoomTog.classList.toggle('on');
  });

  /* ---------- init reveals ---------- */
  observeReveals();
})();
