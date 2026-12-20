/* ==========================================================================
   Sang Phạm — Portfolio landing page
   Tương tác: reveal, vẽ nét, đếm số, menu di động, lọc dự án, dialog case study,
   copy email, form liên hệ (mailto), parallax nhẹ, tilt ảnh chân dung.
   ========================================================================== */
(function () {
  'use strict';

  const $ = (selector, context = document) => context.querySelector(selector);
  const $$ = (selector, context = document) => Array.from(context.querySelectorAll(selector));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = window.matchMedia('(pointer: fine)');

  /* ----------------------------------------------------------------------
     1. Dữ liệu case study (placeholder — thay bằng nội dung thật của bạn)
     ---------------------------------------------------------------------- */
  const PROJECTS = {
    lua: {
      no: '01',
      kind: 'Fintech · Mobile App',
      year: '2025',
      title: 'Lụa',
      subtitle: '— ví số mềm như lụa',
      lede: 'Một ứng dụng ví số cho người mới bắt đầu tiết kiệm: bỏ bớt biểu mẫu rườm rà, thay bằng từng bước nhỏ, dễ hiểu và đủ tin cậy để người dùng dám bấm “bắt đầu”.',
      meta: [
        { label: 'Vai trò', value: 'Lead Product Designer' },
        { label: 'Team', value: '2 designers · 6 engineers · 1 PM' },
        { label: 'Thời gian', value: '12 tuần' },
        { label: 'Công cụ', value: 'Figma, Framer, Maze, React' }
      ],
      cover: './assets/images/project-lua.webp',
      coverAlt: 'Giao diện ứng dụng ví số Lụa trên điện thoại và laptop',
      challenge: 'Người dùng mới bỏ cuộc ngay ở bước xác minh danh tính vì có tới 9 biểu mẫu liên tiếp, thuật ngữ tài chính khó hiểu và cảm giác “app này không đáng tin”. Team cần tăng tỉ lệ kích hoạt mà không nới lỏng tiêu chuẩn bảo mật.',
      steps: [
        'Rút gọn onboarding từ 9 bước xuống còn 4, dùng progressive disclosure để chỉ hỏi đúng thứ cần ở từng thời điểm.',
        'Xây design system “Lụa” với 120+ component và token màu, giúp team design & engineer ship nhanh mà vẫn nhất quán.',
        'Dựng prototype tương tác, test với 18 người dùng thật qua 3 vòng và tinh chỉnh microcopy theo đúng cách họ nói.'
      ],
      results: [
        { value: '+38%', label: 'Tỉ lệ kích hoạt trong 30 ngày đầu' },
        { value: '−41%', label: 'Thời gian hoàn tất onboarding' },
        { value: '4.7/5', label: 'Điểm dễ sử dụng (Maze, n = 42)' }
      ],
      sub: './assets/images/project-lua-ui.webp',
      subAlt: 'Bảng điều khiển phân tích với biểu đồ nhiều màu'
    },
    tramoc: {
      no: '02',
      kind: 'Trà Việt · Brand & Web',
      year: '2024',
      title: 'Trà Mộc',
      subtitle: '— trà Việt, kể bằng giấy',
      lede: 'Một thương hiệu trà thủ công 20 năm tuổi bước ra online: vẫn giữ hồn làng nghề, nhưng khoác lên diện mạo mới đủ gần gũi để người trẻ chịu dừng lại và mua thử.',
      meta: [
        { label: 'Vai trò', value: 'Brand & Web Designer' },
        { label: 'Team', value: '1 designer · 1 illustrator · 3 engineers' },
        { label: 'Thời gian', value: '8 tuần' },
        { label: 'Công cụ', value: 'Illustrator, Figma, Photoshop, Webflow' }
      ],
      cover: './assets/images/project-tramoc.webp',
      coverAlt: 'Ấm trà trắng và chén trà trên khay gỗ của thương hiệu Trà Mộc',
      challenge: 'Trà Mộc có chất lượng tốt và câu chuyện đẹp, nhưng hình ảnh cũ bị chìm giữa hàng trăm thương hiệu trà khác. Website cũ khó mua, tốc độ chậm, khiến khách xem xong rồi rời đi.',
      steps: [
        'Định vị lại thương hiệu quanh hình ảnh giấy dó, mộc bản và nhịp thở chậm; chọn bảng màu nâu trầm — kem — xanh trà.',
        'Thiết kế hệ thống bao bì cho 6 loại trà, kèm bộ ấn phẩm mạng xã hội và câu chuyện từng vùng nguyên liệu.',
        'Làm website kể chuyện làng nghề, giỏ hàng tối giản 2 bước và trang quà tặng theo mùa, tối ưu cho cả điện thoại.'
      ],
      results: [
        { value: '+61%', label: 'Đơn hàng online trong quý đầu' },
        { value: '2.4×', label: 'Thời gian xem trang trung bình' },
        { value: '6 bộ', label: 'Bao bì & hơn 120 ấn phẩm social' }
      ],
      sub: './assets/images/project-tramoc-tea.webp',
      subAlt: 'Ly trà đá màu hổ phách trên bàn gỗ tối'
    },
    song: {
      no: '03',
      kind: 'Du lịch · Web App',
      year: '2024',
      title: 'Sóng',
      subtitle: '— chạm là đi, không cần nghĩ',
      lede: 'Web app lên lịch trình theo cảm hứng: bạn chọn “muốn đi đâu, thích gì”, Sóng lo phần còn lại. Hành trình ba bước, gọn trong một màn hình, không mở mười tab như trước.',
      meta: [
        { label: 'Vai trò', value: 'Product Designer & Front-end' },
        { label: 'Team', value: '2 designers · 4 engineers' },
        { label: 'Thời gian', value: '10 tuần' },
        { label: 'Công cụ', value: 'Figma, Framer, React, Mapbox' }
      ],
      cover: './assets/images/project-song.webp',
      coverAlt: 'Mũi thuyền gỗ trên hồ nước xanh giữa núi đá hùng vĩ',
      challenge: 'Du khách thích tự lên lịch trình nhưng mệt vì phải gom thông tin từ 5–7 nguồn khác nhau. Ý tưởng ban đầu là một form dài liệt kê mọi sở thích — nghe đã thấy mệt.',
      steps: [
        'Phỏng vấn 12 du khách tự túc, nhận ra họ chọn chuyến đi bằng “cảm giác” trước khi quan tâm điểm đến cụ thể.',
        'Thiết kế onboarding mood-first 3 bước, gợi ý lịch trình theo nhịp độ, ngân sách và thời gian rảnh.',
        'Dựng bản đồ kéo-thả trực quan, đồng thời tự code front-end prototype bằng React để kiểm chứng tốc độ và cảm giác mượt.'
      ],
      results: [
        { value: '−45%', label: 'Thời gian lên kế hoạch chuyến đi' },
        { value: '4.8/5', label: 'Điểm hài lòng (beta, n = 64)' },
        { value: '72%', label: 'Người dùng hoàn tất lịch trình đầu tiên' }
      ],
      sub: './assets/images/project-song-trip.webp',
      subAlt: 'Du khách đeo ba lô đứng trước hồ núi yên bình'
    },
    hat: {
      no: '04',
      kind: 'Thời trang bền vững · Brand & Web',
      year: '2023',
      title: 'Hạt',
      subtitle: '— thời trang chậm, sống bền lâu',
      lede: 'Thương hiệu thời trang tái chế từ vải tồn: cần một diện mạo đủ ấm và đủ sang để khách không còn nghĩ đây là “đồ cũ”, mà là “đồ có câu chuyện”.',
      meta: [
        { label: 'Vai trò', value: 'Brand Designer & Web Art Director' },
        { label: 'Team', value: '2 designers · 1 copywriter · 3 engineers' },
        { label: 'Thời gian', value: '9 tuần' },
        { label: 'Công cụ', value: 'Figma, Illustrator, Webflow, Notion' }
      ],
      cover: './assets/images/project-hat.webp',
      coverAlt: 'Những chiếc áo màu be, nâu, kem treo trên giá gỗ của thương hiệu Hạt',
      challenge: 'Hạt muốn khách hiểu giá trị của vải tái chế và trả giá công bằng cho người thợ, nhưng website chỉ có vài dòng giới thiệu chung chung. Tỉ lệ khách quay lại thấp, đơn hàng phụ thuộc gần như hoàn toàn vào mạng xã hội.',
      steps: [
        'Định vị “thời trang chậm, sống bền lâu”; xây giọng điệu thương hiệu mộc mạc, chân thành và bảng màu đất — xanh rêu.',
        'Thiết kế bao bì giấy tái chế, thẻ sản phẩm ghi rõ nguồn gốc từng mảnh vải và hướng dẫn bảo quản.',
        'Làm website với câu chuyện từng bộ sưu tập, bộ lọc theo chất liệu và luồng đặt hàng gọn nhẹ, minh bạch chi phí.'
      ],
      results: [
        { value: '+47%', label: 'Doanh thu online sau 6 tháng' },
        { value: '68%', label: 'Đơn hàng đến từ khách quay lại' },
        { value: '100%', label: 'Bao bì chuyển sang giấy tái chế' }
      ],
      sub: './assets/images/project-hat-shop.webp',
      subAlt: 'Các mẫu áo màu xanh rêu treo trên móc gỗ'
    }
  };

  const icon = (id, cls = 'icon') => `<svg class="${cls}" aria-hidden="true"><use href="#${id}"></use></svg>`;

  function renderProject(project) {
    const meta = project.meta
      .map((item) => `<div><span>${item.label}</span><strong>${item.value}</strong></div>`)
      .join('');
    const steps = project.steps.map((step) => `<li>${step}</li>`).join('');
    const results = project.results
      .map((item) => `<li><strong>${item.value}</strong><span>${item.label}</span></li>`)
      .join('');

    return `
      <div class="pd__top">
        <span class="pd__kind">${project.kind}</span>
        <span class="pd__year">Dự án ${project.no} · ${project.year}</span>
      </div>
      <h2 class="pd__title" id="dialog-title">${project.title} <em>${project.subtitle}</em></h2>
      <p class="pd__lede">${project.lede}</p>
      <div class="pd__meta">${meta}</div>
      <figure class="pd__cover">
        <img src="${project.cover}" alt="${project.coverAlt}" width="1400" height="1050" decoding="async">
      </figure>
      <div class="pd__grid">
        <div class="pd__main">
          <section>
            <h3>Thách thức</h3>
            <p>${project.challenge}</p>
          </section>
          <section>
            <h3>Cách tôi giải quyết</h3>
            <ol>${steps}</ol>
          </section>
        </div>
        <aside class="pd__side">
          <div class="pd__results">
            <h3>Kết quả</h3>
            <ul>${results}</ul>
          </div>
          <figure class="pd__sub">
            <img src="${project.sub}" alt="${project.subAlt}" width="1000" height="700" loading="lazy" decoding="async">
          </figure>
        </aside>
      </div>
      <div class="pd__cta">
        <p>Muốn nghe kể kỹ hơn? Tôi có cả “hậu trường”!</p>
        <a class="btn btn--ink" href="#lien-he" data-dialog-close-link>
          <span>Nhắn cho tôi</span>${icon('icon-arrow-ur')}
        </a>
      </div>
    `;
  }

  /* ----------------------------------------------------------------------
     2. Toast dùng chung
     ---------------------------------------------------------------------- */
  const toast = $('#toast');
  let toastTimer = null;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 2800);
  }

  /* ----------------------------------------------------------------------
     3. Reveal khi cuộn + vẽ nét SVG + đếm số
     ---------------------------------------------------------------------- */
  const revealEls = $$('[data-reveal]');

  if ('IntersectionObserver' in window && !reduceMotion.matches) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -6% 0px' }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  const drawPaths = $$('.draw');
  if ('IntersectionObserver' in window) {
    const drawObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-drawn');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.35, rootMargin: '0px 0px -4% 0px' }
    );
    drawPaths.forEach((path) => drawObserver.observe(path));
  } else {
    drawPaths.forEach((path) => path.classList.add('is-drawn'));
  }

  const counters = $$('[data-count]');
  let countersStarted = false;

  function animateCounter(el) {
    const target = parseFloat(el.dataset.count);
    const decimals = parseInt(el.dataset.decimals || '0', 10);
    const suffix = el.dataset.suffix || '';
    const duration = 1400;
    const start = performance.now();

    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      el.textContent = (target * eased).toFixed(decimals) + suffix;
      if (progress < 1) window.requestAnimationFrame(tick);
    }
    window.requestAnimationFrame(tick);
  }

  if (counters.length && 'IntersectionObserver' in window && !reduceMotion.matches) {
    const counterObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            countersStarted = true;
            counters.forEach(animateCounter);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.45 }
    );
    const statsBlock = $('.stats');
    if (statsBlock) counterObserver.observe(statsBlock);
  }
  void countersStarted;

  /* ----------------------------------------------------------------------
     4. Header, tiến trình cuộn, nút lên đầu trang, parallax nhẹ
     ---------------------------------------------------------------------- */
  const header = $('#site-header');
  const progressBar = $('#scroll-progress-bar');
  const toTop = $('#to-top');
  const dialog = $('#project-dialog');
  const parallaxItems = $$('[data-parallax]').map((el) => ({
    el,
    speed: parseFloat(el.dataset.parallax) || 0
  }));

  let scrollTicking = false;

  function updateParallax() {
    if (reduceMotion.matches) return;
    const vh = window.innerHeight;
    parallaxItems.forEach(({ el, speed }) => {
      const ref = el.parentElement || el;
      const rect = ref.getBoundingClientRect();
      if (rect.bottom < -100 || rect.top > vh + 100) return;
      const center = rect.top + rect.height / 2;
      const offset = (center - vh / 2) * speed * -1;
      el.style.setProperty('--py', offset.toFixed(1) + 'px');
    });
  }

  function onScroll() {
    const y = window.scrollY || window.pageYOffset || 0;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(Math.max(y / docHeight, 0), 1) : 0;

    if (progressBar) progressBar.style.transform = `scaleX(${progress})`;
    if (header) header.classList.toggle('is-scrolled', y > 24);
    if (toTop) toTop.classList.toggle('is-visible', y > 720);
    updateParallax();
    scrollTicking = false;
  }

  function requestScrollUpdate() {
    if (!scrollTicking) {
      scrollTicking = true;
      window.requestAnimationFrame(onScroll);
    }
  }

  window.addEventListener('scroll', requestScrollUpdate, { passive: true });
  window.addEventListener('resize', requestScrollUpdate);
  window.addEventListener('load', requestScrollUpdate);
  onScroll();

  if (toTop) {
    toTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: reduceMotion.matches ? 'auto' : 'smooth' });
    });
  }

  /* ----------------------------------------------------------------------
     5. Tilt ảnh chân dung (chỉ desktop có chuột)
     ---------------------------------------------------------------------- */
  const heroArt = $('.hero-art');
  const heroArtWrap = $('.hero__art');

  if (heroArt && heroArtWrap && finePointer.matches && !reduceMotion.matches) {
    heroArtWrap.addEventListener('pointermove', (event) => {
      const rect = heroArtWrap.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      heroArt.style.setProperty('--ry', `${(x * 6).toFixed(2)}deg`);
      heroArt.style.setProperty('--rx', `${(-y * 5).toFixed(2)}deg`);
    });
    heroArtWrap.addEventListener('pointerleave', () => {
      heroArt.style.removeProperty('--ry');
      heroArt.style.removeProperty('--rx');
    });
  }

  /* ----------------------------------------------------------------------
     6. Menu di động
     ---------------------------------------------------------------------- */
  const navToggle = $('#nav-toggle');
  const mobileMenu = $('#mobile-menu');
  const brand = $('.brand');
  let menuOpen = false;

  function setMenu(open, options = {}) {
    if (!navToggle || !mobileMenu) return;
    menuOpen = open;
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.setAttribute('aria-label', open ? 'Đóng menu' : 'Mở menu');
    mobileMenu.setAttribute('aria-hidden', String(!open));
    mobileMenu.classList.toggle('is-open', open);
    mobileMenu.toggleAttribute('inert', !open);
    document.body.classList.toggle('menu-open', open);

    if (open) {
      window.setTimeout(() => {
        if (!menuOpen) return;
        const firstLink = mobileMenu.querySelector('a');
        if (firstLink) firstLink.focus({ preventScroll: true });
      }, 140);
    } else if (options.returnFocus && navToggle) {
      navToggle.focus({ preventScroll: true });
    }
  }

  if (navToggle && mobileMenu) {
    setMenu(false);
    navToggle.addEventListener('click', () => setMenu(!menuOpen));

    $$('a', mobileMenu).forEach((link) => {
      link.addEventListener('click', () => setMenu(false));
    });

    document.addEventListener('keydown', (event) => {
      if (!menuOpen) return;

      if (event.key === 'Escape') {
        setMenu(false, { returnFocus: true });
        return;
      }

      if (event.key === 'Tab') {
        const focusables = [brand, navToggle, ...$$('a, button', mobileMenu)].filter(Boolean);
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });

    const desktopQuery = window.matchMedia('(min-width: 1021px)');
    const handleDesktop = (event) => {
      if (event.matches && menuOpen) setMenu(false);
    };
    if (desktopQuery.addEventListener) desktopQuery.addEventListener('change', handleDesktop);
    else if (desktopQuery.addListener) desktopQuery.addListener(handleDesktop);
  }

  /* ----------------------------------------------------------------------
     7. Đánh dấu mục nav đang xem
     ---------------------------------------------------------------------- */
  const navLinks = $$('[data-nav-link]');
  const navSections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  if (navSections.length && 'IntersectionObserver' in window) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = '#' + entry.target.id;
          navLinks.forEach((link) => {
            if (link.getAttribute('href') === id) link.setAttribute('aria-current', 'location');
            else link.removeAttribute('aria-current');
          });
        });
      },
      { rootMargin: '-38% 0px -55% 0px', threshold: 0 }
    );
    navSections.forEach((section) => navObserver.observe(section));
  }

  /* ----------------------------------------------------------------------
     8. Lọc dự án
     ---------------------------------------------------------------------- */
  const filterButtons = $$('.filter');
  const workGrid = $('#work-grid');
  const workCards = workGrid ? $$('.project', workGrid) : [];

  if (filterButtons.length && workGrid && workCards.length) {
    filterButtons.forEach((button) => {
      button.addEventListener('click', () => {
        const filter = button.dataset.filter || 'all';

        filterButtons.forEach((item) => {
          const active = item === button;
          item.classList.toggle('is-active', active);
          item.setAttribute('aria-pressed', String(active));
        });

        const visibleCards = workCards.filter(
          (card) => filter === 'all' || (card.dataset.categories || '').split(/\s+/).includes(filter)
        );

        workCards.forEach((card) => {
          const show = visibleCards.includes(card);
          card.hidden = !show;
          card.classList.remove('project--feature');
          if (show) card.classList.add('is-visible');
        });

        workGrid.classList.toggle('is-filtered', filter !== 'all');

        if (visibleCards.length % 2 === 1) {
          visibleCards[visibleCards.length - 1].classList.add('project--feature');
        }

        if (!reduceMotion.matches && typeof Element.prototype.animate === 'function') {
          visibleCards.forEach((card, index) => {
            card.animate(
              [
                { opacity: 0, translate: '0 24px' },
                { opacity: 1, translate: '0 0' }
              ],
              {
                duration: 560,
                delay: index * 60,
                easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
                fill: 'backwards'
              }
            );
          });
        }
      });
    });
  }

  /* ----------------------------------------------------------------------
     9. Dialog case study
     ---------------------------------------------------------------------- */
  const dialogContent = $('#dialog-content');
  let dialogTrigger = null;

  function openProject(id, trigger) {
    if (!dialog || !dialogContent || !PROJECTS[id]) return;
    dialogContent.innerHTML = renderProject(PROJECTS[id]);
    dialogTrigger = trigger || null;
    dialog.scrollTop = 0;
    if (typeof dialog.showModal === 'function') {
      dialog.showModal();
    } else {
      dialog.setAttribute('open', '');
    }
    document.documentElement.classList.add('modal-open');
    document.body.classList.add('modal-open');
    const closeButton = $('.project-dialog__close', dialog);
    if (closeButton) closeButton.focus({ preventScroll: true });
  }

  function closeProjectDialog() {
    if (!dialog || !dialog.open) return;
    dialog.close();
  }

  $$('[data-open-project]').forEach((button) => {
    button.addEventListener('click', () => openProject(button.dataset.openProject, button));
  });

  if (dialog) {
    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) {
        closeProjectDialog();
        return;
      }
      if (event.target.closest('[data-dialog-close]')) {
        closeProjectDialog();
        return;
      }
      if (event.target.closest('[data-dialog-close-link]')) {
        closeProjectDialog();
      }
    });

    dialog.addEventListener('close', () => {
      document.documentElement.classList.remove('modal-open');
      document.body.classList.remove('modal-open');
      if (dialogTrigger) {
        dialogTrigger.focus({ preventScroll: true });
        dialogTrigger = null;
      }
    });

    dialog.addEventListener('cancel', () => {
      document.documentElement.classList.remove('modal-open');
      document.body.classList.remove('modal-open');
    });
  }

  /* ----------------------------------------------------------------------
     10. Copy email
     ---------------------------------------------------------------------- */
  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (error) {
        /* thử fallback bên dưới */
      }
    }
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.top = '-100px';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    let copied = false;
    try {
      copied = document.execCommand('copy');
    } catch (error) {
      copied = false;
    }
    document.body.removeChild(area);
    return copied;
  }

  $$('[data-copy]').forEach((button) => {
    button.addEventListener('click', async () => {
      const text = button.dataset.copy || '';
      const label = $('span', button);
      const copied = await copyText(text);

      if (copied) {
        button.classList.add('is-copied');
        if (label) label.textContent = 'Đã copy!';
        showToast('Đã copy email: ' + text);
        window.clearTimeout(button._copyTimer);
        button._copyTimer = window.setTimeout(() => {
          button.classList.remove('is-copied');
          if (label) label.textContent = 'Copy';
        }, 2400);
      } else {
        showToast('Chưa copy tự động được — email: ' + text);
      }
    });
  });

  /* ----------------------------------------------------------------------
     11. Form liên hệ → mở ứng dụng email (mailto)
     ---------------------------------------------------------------------- */
  const contactForm = $('#contact-form');
  const formStatus = $('#form-status');

  if (contactForm) {
    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();

      if (typeof contactForm.checkValidity === 'function' && !contactForm.checkValidity()) {
        contactForm.reportValidity();
        return;
      }

      const data = new FormData(contactForm);
      const name = String(data.get('name') || '').trim();
      const email = String(data.get('email') || '').trim();
      const role = String(data.get('role') || '').trim();
      const message = String(data.get('message') || '').trim();

      const subject = `[Portfolio] ${role} — ${name}`;
      const body = [
        'Xin chào Sang,',
        '',
        message,
        '',
        '—',
        `Tên: ${name}`,
        `Email: ${email}`,
        `Vị trí / nội dung: ${role}`
      ].join('\n');

      const mailto = `mailto:hello@sangpham.design?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

      if (formStatus) {
        formStatus.classList.add('is-success');
        formStatus.innerHTML = `Đã soạn sẵn email trong ứng dụng của bạn. Nếu cửa sổ email chưa mở, <a href="${mailto}">bấm vào đây để gửi</a>.`;
      }

      window.location.href = mailto;
    });
  }

  /* ----------------------------------------------------------------------
     12. Giờ TP.HCM ở footer
     ---------------------------------------------------------------------- */
  const timeEl = $('#local-time');
  function updateLocalTime() {
    if (!timeEl) return;
    try {
      const time = new Intl.DateTimeFormat('vi-VN', {
        timeZone: 'Asia/Ho_Chi_Minh',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      }).format(new Date());
      timeEl.textContent = `TP.HCM · ${time}`;
    } catch (error) {
      timeEl.textContent = 'TP.HCM';
    }
  }
  updateLocalTime();
  window.setInterval(updateLocalTime, 60000);

  /* ----------------------------------------------------------------------
     13. Nếu đổi cài đặt giảm chuyển động → hiện toàn bộ nội dung
     ---------------------------------------------------------------------- */
  const handleMotionPreference = (event) => {
    if (event.matches) {
      revealEls.forEach((el) => el.classList.add('is-visible'));
      drawPaths.forEach((path) => path.classList.add('is-drawn'));
      parallaxItems.forEach(({ el }) => el.style.removeProperty('--py'));
    }
  };
  if (reduceMotion.addEventListener) reduceMotion.addEventListener('change', handleMotionPreference);
  else if (reduceMotion.addListener) reduceMotion.addListener(handleMotionPreference);
})();
