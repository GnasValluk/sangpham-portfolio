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
     1. Dữ liệu dự án & case study
     ---------------------------------------------------------------------- */
  const PROJECTS = {
    qrgate: {
      no: '01',
      kind: 'Quân đội · Sáng kiến được chứng nhận',
      year: '2026',
      title: 'Hệ thống quản lý ra vào doanh trại bằng mã QR',
      subtitle: '— đồng tác giả sáng kiến',
      lede: 'Trong thời gian phục vụ tại ngũ, tôi là đồng tác giả sáng kiến “Hệ thống quản lý ra vào doanh trại bằng mã QR” — phần mềm nội bộ giúp quản lý lượt ra vào bằng mã QR, được đơn vị chứng nhận ngày 22/10/2026 và đang phục vụ nội bộ.',
      meta: [
        { label: 'Vai trò', value: 'Đồng tác giả sáng kiến' },
        { label: 'Bối cảnh', value: 'Phục vụ tại ngũ' },
        { label: 'Thời gian', value: 'Chứng nhận 22/10/2026' },
        { label: 'Trạng thái', value: 'Đang dùng nội bộ' }
      ],
      cover: './assets/images/project-qrgate-wide.webp',
      coverAlt: 'Nền đỏ với Quốc huy Việt Nam và hoạ tiết mã QR — bìa dự án Hệ thống quản lý ra vào doanh trại bằng mã QR',
      challenge: 'Việc ra vào doanh trại hằng ngày cần được ghi nhận rõ ràng, nhanh và tra cứu được, nhưng cách ghi chép thủ công dễ sót, khó tổng hợp và mất thời gian.',
      steps: [
        'Thiết kế luồng xác thực bằng mã QR cho từng lượt vào – ra, không cần ghi chép tay.',
        'Ghi nhận tự động và lưu lại lịch sử để tra cứu nhanh theo ngày, theo người.',
        'Tối ưu thao tác gọn gàng để dùng thuận tiện trong môi trường công tác nội bộ.'
      ],
      results: [
        { value: '22/10/2026', label: 'Chứng nhận sáng kiến cấp đơn vị' },
        { value: 'QR', label: 'Xác thực lượt vào – ra' },
        { value: 'Nội bộ', label: 'Đang sử dụng, không công khai mã nguồn' }
      ],
      certificate: {
        src: './assets/images/certificate-qrgate.webp',
        alt: 'Mặt trước giấy chứng nhận sáng kiến ghi tên Trung sỹ Phạm Duy Sang là đồng tác giả sáng kiến: Hệ thống quản lý ra vào doanh trại bằng mã QR, ngày 22/10/2026; thông tin đơn vị, mộc đỏ và người ký đã được làm nhoè',
        width: 1440,
        height: 1018,
        back: {
          src: './assets/images/certificate-qrgate-cover.webp',
          alt: 'Mặt sau (bìa) màu xanh của giấy chứng nhận sáng kiến, có tiêu đề CHỨNG NHẬN SÁNG KIẾN; thông tin đơn vị đã được làm nhoè',
          width: 1446,
          height: 998
        },
        caption: 'Giấy chứng nhận sáng kiến (22/10/2026) — mặt trước &amp; mặt sau, đã làm nhoè thông tin đơn vị, mộc đỏ và người ký.'
      },
      sub: './assets/images/project-qrgate-detail.webp',
      subAlt: 'Quốc huy Việt Nam trên nền đỏ với hoạ tiết mã QR',
      cta: 'Phần mềm nội bộ — muốn nghe kể kỹ hơn? Nhắn cho tôi nhé!'
    },
    sparkdrop: {
      no: '02',
      kind: 'LAN · Ứng dụng đa nền tảng',
      year: '2026',
      title: 'SparkDrop',
      subtitle: '— truyền file & chat qua LAN',
      lede: 'SparkDrop giúp gửi file và trò chuyện giữa các thiết bị trong cùng mạng LAN — không cần tài khoản, không cần server, không thu thập dữ liệu.',
      meta: [
        { label: 'Vai trò', value: 'Tác giả & người phát triển' },
        { label: 'Nền tảng', value: 'Windows · Android · macOS · iOS' },
        { label: 'Công nghệ', value: 'Flutter + Rust' },
        { label: 'Giấy phép', value: 'Apache-2.0' }
      ],
      cover: './assets/images/project-sparkdrop-wide.webp',
      coverAlt: 'Ảnh chụp trang web chính thức của SparkDrop',
      challenge: 'Chuyển file qua cloud hay mạng xã hội phụ thuộc vào tài khoản, internet và dễ lộ dữ liệu — trong khi các thiết bị trong cùng một mạng LAN hoàn toàn có thể kết nối trực tiếp với nhau.',
      steps: [
        'Thiết kế giao diện bằng Flutter, xử lý mạng và mã hoá bằng lõi Rust.',
        'Hỗ trợ 6 kiểu kết nối LAN, xác thực lẫn nhau bằng TLS 1.3 và ghim fingerprint.',
        'Bổ sung chat, lịch sử hội thoại cục bộ và xem trước media — không cần server, không telemetry.'
      ],
      results: [
        { value: '4', label: 'Nền tảng: Windows, Android, macOS, iOS' },
        { value: '0', label: 'Server · tài khoản · telemetry' },
        { value: 'TLS 1.3', label: 'Mã hoá hai chiều, ghim fingerprint' }
      ],
      sub: './assets/images/project-sparkdrop-app.webp',
      subAlt: 'Màn hình trò chuyện và chuyển file thật của SparkDrop',
      links: [
        { label: 'Xem website', href: 'https://gnasvalluk.github.io/SparkDrop/' },
        { label: 'Mã nguồn GitHub', href: 'https://github.com/GnasValluk/SparkDrop' }
      ]
    },
    sangmorse: {
      no: '03',
      kind: 'Mobile · Học Morse',
      year: '2026',
      title: 'Sangmorse',
      subtitle: '— học & luyện nghe Morse',
      lede: 'Sangmorse là ứng dụng luyện nhận tín hiệu Morse song ngữ, mô phỏng máy thu sóng ngắn chân thật và hỗ trợ tổ chức thi trên LAN với kết quả được ký số.',
      meta: [
        { label: 'Vai trò', value: 'Tác giả & người phát triển' },
        { label: 'Nền tảng', value: 'Android · Windows · macOS · iOS' },
        { label: 'Công nghệ', value: 'Dart / Flutter' },
        { label: 'Chuẩn tín hiệu', value: 'ITU-R M.1677' }
      ],
      cover: './assets/images/project-sangmorse-wide.webp',
      coverAlt: 'Ảnh chụp trang web chính thức của Sangmorse',
      challenge: 'Học nghe Morse cần luyện tai đều đặn với tín hiệu chuẩn, nhưng phần lớn tài liệu hiện có khô khan và thiếu môi trường thực hành, tổ chức thi đáng tin cậy.',
      steps: [
        'Xây lộ trình luyện nghe theo phương pháp Koch, bài học song ngữ và bảng tín hiệu theo chuẩn ITU-R M.1677.',
        'Mô phỏng máy thu sóng ngắn với âm thanh 48 kHz · 16-bit, tự kiểm tra và theo dõi tiến độ.',
        'Làm nền tảng thi qua LAN: đề thi và kết quả được ký số Ed25519, chạy 100% offline.'
      ],
      results: [
        { value: 'ITU-R M.1677', label: 'Chuẩn tín hiệu Morse' },
        { value: 'Ed25519', label: 'Ký số kết quả thi LAN' },
        { value: '100%', label: 'Offline, không cần internet' }
      ],
      sub: './assets/images/project-sangmorse-app.webp',
      subAlt: 'Màn hình luyện nghe Morse thật của Sangmorse',
      links: [
        { label: 'Xem website', href: 'https://gnasvalluk.github.io/Sangmorse/' },
        { label: 'Mã nguồn GitHub', href: 'https://github.com/GnasValluk/Sangmorse' }
      ]
    },
    shieldgate: {
      no: '04',
      kind: 'Windows · Tiện ích bảo mật',
      year: '2026',
      title: 'ShieldGate',
      subtitle: '— lá chắn USB cho Windows',
      lede: 'ShieldGate là công cụ bảo vệ USB di động cho Windows: quét thiết bị cắm ngoài, dọn dấu vết virus shortcut, sửa lỗi và theo dõi thiết bị — không cần cài đặt hay kết nối mạng.',
      meta: [
        { label: 'Vai trò', value: 'Tác giả & người phát triển' },
        { label: 'Nền tảng', value: 'Windows 7+' },
        { label: 'Công nghệ', value: 'C# · bản 3.3.1' },
        { label: 'Giấy phép', value: 'MIT · 694 KB' }
      ],
      cover: './assets/images/project-shieldgate-wide.webp',
      coverAlt: 'Ảnh chụp trang web chính thức của ShieldGate',
      challenge: 'Môi trường cắm nhiều loại USB rất dễ lây virus shortcut và làm hỏng ổ đĩa, trong khi phần mềm diệt virus cài đặt nặng nề, cần mạng và can thiệp sâu vào hệ thống.',
      steps: [
        'Viết công cụ C# dạng portable: một tệp chạy ngay, không cần installer hay driver.',
        'Tự động quét thiết bị lưu động, xoá dấu vết shortcut virus và sửa lỗi ổ đĩa.',
        'Theo dõi các thiết bị đã cắm, hoạt động hoàn toàn offline với 0 telemetry.'
      ],
      results: [
        { value: '4★', label: 'Sao trên GitHub' },
        { value: '694 KB', label: 'Một tệp, không cần cài đặt' },
        { value: '0', label: 'Telemetry — hoàn toàn offline' }
      ],
      sub: './assets/images/project-shieldgate-app.webp',
      subAlt: 'Giao diện bảo vệ USB thật của ShieldGate',
      links: [
        { label: 'Xem website', href: 'https://shieldgate-cyan.vercel.app/en' },
        { label: 'Mã nguồn GitHub', href: 'https://github.com/GnasValluk/shieldgate' }
      ]
    },
    guard: {
      no: '05',
      kind: 'Quân đội · Phần mềm nội bộ',
      year: '2025',
      title: 'Lịch Gác Cổng',
      subtitle: '— rõ người, rõ ca',
      lede: 'Phần mềm nội bộ giúp quản lý và sắp xếp lịch gác cổng cho lữ đoàn — số hoá danh sách, chia ca gọn gàng và dễ điều chỉnh khi có thay đổi.',
      meta: [
        { label: 'Vai trò', value: 'Tác giả & người phát triển' },
        { label: 'Bối cảnh', value: 'Phục vụ tại ngũ' },
        { label: 'Thời gian', value: '2025' },
        { label: 'Trạng thái', value: 'Đang dùng nội bộ' }
      ],
      cover: './assets/images/project-guard-wide.webp',
      coverAlt: 'Nền đỏ với Quốc huy Việt Nam và hoạ tiết lịch — bìa dự án Lịch Gác Cổng',
      challenge: 'Lịch gác cổng của đơn vị được sắp xếp thủ công, dễ trùng ca và khó theo dõi khi có người thay đổi hoặc đổi ca đột xuất.',
      steps: [
        'Số hoá danh sách cán bộ, chiến sĩ và các vị trí ca gác.',
        'Hỗ trợ xếp lịch và chia ca theo quy tắc, theo dõi gọn gàng theo tuần.',
        'Cho phép điều chỉnh nhanh khi có thay đổi mà vẫn giữ lịch rõ ràng.'
      ],
      results: [
        { value: 'Nội bộ', label: 'Phần mềm dùng trong lữ đoàn' },
        { value: '2025', label: 'Triển khai trong thời gian tại ngũ' },
        { value: 'Gọn', label: 'Xếp lịch, chia ca, điều chỉnh dễ' }
      ],
      sub: './assets/images/project-guard-detail.webp',
      subAlt: 'Quốc huy Việt Nam trên nền đỏ với hoạ tiết lịch',
      cta: 'Phần mềm nội bộ — muốn nghe kể kỹ hơn? Nhắn cho tôi nhé!'
    },
    easycapture: {
      no: '06',
      kind: 'Windows · Ghi màn hình & Livestream',
      year: '2026',
      title: 'EasyCapture',
      subtitle: '— quay màn hình & livestream',
      lede: 'EasyCapture là phần mềm ghi màn hình, cửa sổ, âm thanh ứng dụng và livestream cho Windows — dựng cảnh nhiều lớp, xuất H.264 + AAC, chạy gọn trong một tệp .exe.',
      meta: [
        { label: 'Vai trò', value: 'Tác giả & người phát triển' },
        { label: 'Nền tảng', value: 'Windows 10/11' },
        { label: 'Công nghệ', value: 'C++ · bản 1.5.0' },
        { label: 'Giấy phép', value: 'Apache-2.0' }
      ],
      cover: './assets/images/project-easycapture-wide.webp',
      coverAlt: 'Ảnh chụp trang web chính thức của EasyCapture',
      challenge: 'Quay màn hình và livestream thường cần phần mềm nặng, nhiều bước cài đặt, watermark hoặc giới hạn chất lượng — trong khi nhu cầu chỉ là mở lên, chọn cảnh và quay.',
      steps: [
        'Viết lõi ghi hình C++ cho Windows: ghi màn hình, cửa sổ và âm thanh ứng dụng ở 1080p60, mã hoá H.264 + AAC.',
        'Xây trình dựng cảnh với 8 lớp trong một cảnh: màn hình, camera, ảnh, chữ, âm thanh…',
        'Tích hợp phát trực tiếp lên YouTube/Twitch, đóng gói một tệp .exe, 0 watermark.'
      ],
      results: [
        { value: '1080p60', label: 'Ghi màn hình, cửa sổ, âm thanh app' },
        { value: '1 tệp .exe', label: 'Không watermark, không cần cài đặt' },
        { value: '8 lớp', label: 'Dựng cảnh trong một cảnh quay' }
      ],
      sub: './assets/images/project-easycapture-app.webp',
      subAlt: 'Giao diện dựng cảnh thật của EasyCapture',
      links: [
        { label: 'Xem website', href: 'https://gnasvalluk.github.io/EasyCapture/' },
        { label: 'Mã nguồn GitHub', href: 'https://github.com/GnasValluk/EasyCapture' }
      ]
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
    const links = (project.links || [])
      .map(
        (link) =>
          `<a class="btn btn--violet" href="${link.href}" target="_blank" rel="noopener noreferrer"><span>${link.label}</span>${icon('icon-arrow-ur')}</a>`
      )
      .join('');
    const ctaNote = project.cta || 'Xem sản phẩm trực tiếp, hoặc nhắn cho tôi để nghe thêm “hậu trường”!';
    const certBack = project.certificate && project.certificate.back
      ? `
        <div class="pd__cert-back">
          <img src="${project.certificate.back.src}" alt="${project.certificate.back.alt}" width="${project.certificate.back.width || 1446}" height="${project.certificate.back.height || 998}" loading="lazy" decoding="async">
        </div>`
      : '';
    const certificate = project.certificate
      ? `
      <figure class="pd__cert">
        <div class="pd__cert-front">
          <img src="${project.certificate.src}" alt="${project.certificate.alt}" width="${project.certificate.width || 1440}" height="${project.certificate.height || 1018}" loading="lazy" decoding="async">
        </div>${certBack}
        <figcaption>${project.certificate.caption}</figcaption>
      </figure>`
      : '';

    return `
      <div class="pd__top">
        <span class="pd__kind">${project.kind}</span>
        <span class="pd__year">Dự án ${project.no} · ${project.year}</span>
      </div>
      <h2 class="pd__title" id="dialog-title">${project.title} <em>${project.subtitle}</em></h2>
      <p class="pd__lede">${project.lede}</p>
      <div class="pd__meta">${meta}</div>
      <figure class="pd__cover">
        <img src="${project.wide || project.cover}" alt="${project.coverAlt}" width="1400" height="735" decoding="async">
      </figure>${certificate}
      <div class="pd__grid">
        <div class="pd__main">
          <section>
            <h3>Vấn đề</h3>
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
        <p>${ctaNote}</p>
        <div class="pd__actions">
          ${links}
          <a class="btn btn--ink" href="#lien-he" data-dialog-close-link>
            <span>Nhắn cho tôi</span>${icon('icon-arrow-ur')}
          </a>
        </div>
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

      const mailto = `mailto:phamduysang.work210@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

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
