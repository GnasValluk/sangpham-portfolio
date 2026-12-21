# Sang Phạm — Portfolio Landing Page

Landing page cá nhân một trang cho **Phạm Duy Sang (Sang Phạm) — Product Builder (Mobile & Web App)**, thiết kế theo phong cách **art giấy xé (torn paper) + nét vẽ tay mượt mà**: giấy kem pha mint có vân, các mảng giấy xé viền răng cưa, băng keo giấy, gạch chân nét mực, highlight màu chanh và logo là **chữ ký tay “Sang Phạm.”**.

Trang chạy hoàn toàn tĩnh (HTML + CSS + JavaScript thuần, không framework), dùng **Vite** để dev/build.

🌐 **Bản chạy trực tuyến:** <https://gnasvalluk.github.io/sangpham-portfolio/>

---

## 1. Chạy nhanh

Yêu cầu: **Node.js 20.19+ hoặc 22+** (đã test với Node 24) và npm.

```bash
npm install        # cài Vite (devDependency duy nhất)
npm run dev        # chạy dev server → http://localhost:5173
npm run build      # build bản production vào thư mục dist/
npm run preview    # xem thử bản build → http://localhost:4173
```

> **Lưu ý:** nên xem qua `npm run dev` hoặc `npm run preview` (hoặc deploy lên hosting).
> Nếu mở trực tiếp `index.html` / `dist/index.html` bằng `file://`, trình duyệt sẽ chặn font self-hosted vì CORS nên chữ sẽ rơi về font hệ thống (bố cục và hiệu ứng giấy xé vẫn hiển thị bình thường).
>
> Khi deploy lên GitHub Pages / Netlify / Vercel ở thư mục con, cấu hình `base: './'` trong `vite.config.js` đã đảm bảo đường dẫn tương đối.

---

## 2. Cấu trúc thư mục

```
sangpham_landingpage/
├─ index.html                 # Toàn bộ markup: SVG sprite, filter giấy xé, các section, dialog dự án
├─ script.js                  # Toàn bộ tương tác + dữ liệu 6 dự án (PROJECTS)
├─ styles.css                 # Tokens màu/font, reset, giấy xé, header/nav, hero, marquee, animation
├─ styles-sections.css        # Section, band tối, About + stats, Dự án + bộ lọc
├─ styles-journey.css         # Kinh nghiệm (timeline, kỹ năng, công cụ, học vấn), Mobile SEC, Quy trình, Ghi nhận
├─ styles-contact.css         # Liên hệ, form, footer chữ lớn
├─ styles-dialog.css          # Dialog dự án, toast, nút lên đầu trang, responsive bổ sung, print
├─ vite.config.js             # base './', plugin copy assets/ + script.js vào dist, bỏ crossorigin ở CSS
├─ package.json
├─ bieu-mau-thong-tin.html    # Biểu mẫu thu thập thông tin cá nhân (không thuộc trang chính)
└─ assets/
   ├─ favicon.svg             # Favicon: ô giấy xé màu violet + chữ S viết tay màu kem
   ├─ Sang-Pham-CV.pdf        # CV 1 trang A4, nội dung thật (2026)
   ├─ fonts/                  # Font self-hosted (woff2, đã tách subset vietnamese/latin-ext/latin)
   │  └─ fonts.css
   └─ images/
      ├─ portrait-sang.webp              # Ảnh chân dung thật trong polaroid hero (768×768)
      ├─ project-qrgate.webp / -wide / -detail     # Hệ thống quản lý ra vào doanh trại bằng mã QR — bìa đỏ + Quốc huy (1400×1050 / 1400×735 / 1000×700)
      ├─ certificate-qrgate.webp          # Mặt trước giấy chứng nhận sáng kiến (đã làm nhoè thông tin đơn vị, mộc đỏ, người ký; 1440×1018)
      ├─ certificate-qrgate-cover.webp    # Mặt sau (bìa xanh) giấy chứng nhận (đã làm nhoè dòng đơn vị "Quân khu 9 / Lữ đoàn 226"; 1446×998)
      ├─ collab-pixel-survivors.webp / -1 / -2    # Ảnh thật từ Steam cho Pixel Survivors: Roguelike (1400×452 + 2 ảnh 1280×720)
      ├─ mobilesec-hero.svg               # Minh hoạ Mobile SEC: điện thoại + lá chắn, chip AI, USB, laptop, mạng LAN (1400×820)
      ├─ mobilesec-mobile.svg             # Minh hoạ bảo mật di động: điện thoại, lá chắn, vân tay, mã hoá (1000×700)
      ├─ mobilesec-ai.svg                 # Minh hoạ AI & bảo mật: chip AI, mạng nơ-ron, lá chắn điện thoại (1000×700)
      ├─ project-sparkdrop.webp / -wide / -app     # SparkDrop — ảnh thật từ website + app
      ├─ project-sangmorse.webp / -wide / -app     # Sangmorse — ảnh thật từ website + app
      ├─ project-shieldgate.webp / -wide / -app    # ShieldGate — ảnh thật từ website + app
      ├─ project-guard.webp / -wide / -detail      # Lịch Gác Cổng — bìa đỏ + Quốc huy
      ├─ project-easycapture.webp / -wide / -app   # EasyCapture — ảnh thật từ website + app
      ├─ grain.png                       # Tile vân giấy 320×320 phủ toàn trang (body::after)
      └─ og-image.jpg                    # Ảnh share Facebook/Zalo 1280×672 (chụp từ hero thật)
```

Các section trong trang (theo thứ tự): `#hero` → `#ve-toi` (Về tôi) → `#du-an` (Dự án chọn lọc) → `#kinh-nghiem` (Kinh nghiệm & Kỹ năng) → `#dinh-huong` (Định hướng — bảo mật trong thời đại AI, từ Mobile Security mở rộng ra các mảng khác) → `#quy-trinh` (Quy trình) → `#ghi-nhan` (Sáng kiến & ghi nhận) → `#lien-he` (Liên hệ + Footer). Thanh điều hướng desktop và menu di động dùng chung 7 mục theo đúng thứ tự này (đánh số 01–07).

---

## 3. Hệ thống thiết kế

### Màu sắc (khai báo trong `:root` của `styles.css`)

| Token | Mã | Dùng cho |
| --- | --- | --- |
| `--ink` | `#111a2b` | Chữ chính, mực, band tối |
| `--cream` | `#eaf0eb` | Nền trang |
| `--paper` | `#f8faf6` | Mặt giấy sáng (card, dialog) |
| `--sand` | `#d2e1db` | Dải giấy cát xen kẽ giữa các section |
| `--violet` / `--violet-deep` / `--violet-ink` | `#8a70ff` / `#5a3fd6` / `#472fb8` | Điểm nhấn, nút, chữ nhấn trên nền sáng |
| `--violet-light` | `#cbc0ff` | Chữ/nhấn trên nền tối (đạt tương phản AA) |
| `--teal` / `--teal-deep` | `#0a766e` / `#075e58` | Mảng xanh giấy xé, link, điểm nhấn phụ |
| `--lime` | `#d9f05a` | Highlight nét cọ, băng keo, ghi chú |

Bảng màu “risograph mát”: nền giấy kem pha mint (`#eaf0eb`), mực xanh đen (`#111a2b`), nhấn **violet điện** (`#8a70ff`) kết hợp xanh teal (`#0a766e`) và highlight chanh (`#d9f05a`). Không dùng hồng.

### Logo & nhận diện chữ ký tay

- **Chữ ký “Sang Phạm.”** viết bằng *Dancing Script* (đậm, nghiêng nhẹ) kèm **nét gạch chân SVG màu violet** tự vẽ lại khi hover/focus — dùng làm logo ở header (`.brand`), lõi tem tròn “Open to work” ở hero (`.badge-sign`, đứng yên trong khi vòng chữ `.badge-ring` xoay), chữ ký góc dưới bên phải wordmark khổng lồ ở footer (`.footer__sign`) và nét bút lớn trang trí trong menu di động (`.mobile-menu__sign`).
- **Favicon** (`assets/favicon.svg`): ô giấy xé màu violet với nét chữ **S** viết tay màu kem và gạch chân.
- Các dấu sao trang trí kiểu cũ đã bỏ: dấu phân cách marquee thay bằng **nét lượn tay** (`.marquee__sep`), ghi chú About dùng **trái tim nét vẽ** (`.about-note__mark`). Mục “Sáng kiến & ghi nhận” dùng nhãn pill `.voice__tag`, không còn sao đánh giá hay lời chứng thực hư cấu.
- Trong **CV PDF**, chữ ký “Sang Phạm” cũng xuất hiện ở dòng chân trang và bảng màu đã đồng bộ với web.

### Typography (self-hosted, khai báo ở `assets/fonts/fonts.css`)

- **Fraunces** (variable, có italic) — tiêu đề lớn, trích dẫn.
- **Be Vietnam Pro** (400/500/600/700 + italic) — nội dung, UI.
- **Dancing Script** — chữ viết tay (ghi chú, caption, P.S.).

Không phụ thuộc Google Fonts/CDN — trang chạy được offline, không lộ dữ liệu người xem cho bên thứ ba.

### Hiệu ứng art giấy xé

- **Filter SVG** (`<defs>` đầu `index.html`): `#tear-xs`, `#tear-sm`, `#tear-md`, `#tear-lg`, `#tear-xl`, `#tear-wide` dùng `feTurbulence` + `feDisplacementMap` để làm mép giấy răng cưa tự nhiên. Các khối giấy dùng class `.torn` kèm kích thước `.torn--xs/sm/md/lg/xl`, biến thể màu `.torn--paper`, `.torn--ink`, `.torn--lime`, `.torn--violet`, `.torn--teal` (định nghĩa ở đầu `styles.css`); `#tear-wide` dùng trực tiếp cho các dải giấy lớn (`.band`, `.contact-form`…).
- **Băng keo giấy** `.tape` (`.tape--lime`, `.tape--violet`, `.tape--ink`, `.tape--paper`).
- **Vân giấy** `body::after` phủ tile `grain.png` ở chế độ `pointer-events: none`.
- **Nét vẽ tay**: các đường SVG `.scribble .draw` tự vẽ khi cuộn tới (dùng `pathLength="1"` + `stroke-dasharray`).

### Chuyển động & khả năng truy cập

- Hỗ trợ đầy đủ `prefers-reduced-motion: reduce` (tắt parallax/tilt, hiện ngay nội dung, không đếm số).
- Skip link “Bỏ qua để đến nội dung chính”, menu di động có `aria-expanded`, `inert`, đóng bằng `Esc`, giữ focus trong menu/dialog.
- Nút lọc có `aria-pressed`; dialog dùng `<dialog>` gốc (`showModal`), đóng bằng `Esc`/backdrop/nút X và trả focus về nút đã mở.
- Ảnh có `alt` tiếng Việt mô tả nội dung; icon trang trí `aria-hidden="true"`.

---

## 4. Tính năng & tương tác (trong `script.js`)

| Nhóm | Mô tả |
| --- | --- |
| Header | Sticky, đổi nền khi cuộn (`.is-scrolled`), thanh tiến trình cuộn đầu trang, highlight mục đang xem bằng `aria-current` |
| Menu di động | Mở/đóng, khoá cuộn nền, đóng khi chọn link hoặc nhấn `Esc`, tự đóng khi lên màn hình lớn |
| Hero | Parallax nhẹ theo chuột (chỉ khi `pointer: fine`), nghiêng collage giấy, vòng chữ quanh tem “Open to work” xoay (chữ ký “Sang” ở giữa đứng yên), chữ hiện theo nhịp; dãy chip lĩnh vực (Mobile App, Mobile SEC, Web & Desktop, AI-assisted, Đồ hoạ – In ấn) |
| Reveal | Các phần tử `[data-reveal]` hiện dần khi cuộn tới, đường `.draw` tự vẽ, 4 số liệu ở About đếm lên (6 dự án · 5+ · 1 · 3) |
| Định hướng | Section riêng `#dinh-huong` (dải giấy than): **“AI bùng nổ, bảo mật phải đi trước.”** — đánh giá bối cảnh AI bùng nổ (ai cũng viết được code nhanh hơn, kéo theo bề mặt tấn công rộng hơn) và vai trò dev đang chuyển sang **làm trọn sản phẩm, chịu trách nhiệm cho sản phẩm** thay vì chỉ code theo framework; dẫn dắt từ Mobile Security (bắt đầu từ chính app tự làm) rồi mở rộng ra web, desktop, LAN, AI; banner minh hoạ lớn + 3 thẻ (Bảo mật di động, Phát triển app di động, AI & các mảng khác) kèm ảnh, 4 mảng khác vẫn làm và 3 nguyên tắc (An toàn từ kiến trúc · Làm trọn sản phẩm, chịu trách nhiệm · AI là cộng sự, không phải cái cớ) |
| Dự án | 6 dự án thật, lọc theo **Tất cả (06) / Mobile (02) / Web & Desktop (04) / Quân đội (02)**; dự án lẻ cuối hàng tự trải rộng (`.project--feature`) |
| Case study | Bấm thẻ dự án → mở `<dialog>` với mô tả, 4 thông tin meta, vấn đề, 3 bước thực hiện, 3 kết quả, ảnh phụ thật; riêng dự án QR có thêm ảnh **giấy chứng nhận sáng kiến** mặt trước &amp; mặt sau (`.pd__cert`, đã làm nhoè thông tin đơn vị/mộc đỏ/người ký); dự án mã nguồn mở có thêm nút **Xem website** / **Mã nguồn GitHub** (`.pd__actions`), cùng nút “Nhắn cho tôi” đóng dialog và cuộn tới `#lien-he` |
| Hợp tác game | Khối `.collab` giới thiệu **Pixel Survivors: Roguelike** kèm ảnh thật từ Steam (banner + 2 ảnh chụp màn hình), nút mở trang Steam |
| Liên hệ | Nút **Copy** email (có toast + đổi nhãn “Đã copy!”), link `tel:`, social links (GitHub, Facebook, Threads), form kiểm tra hợp lệ rồi soạn email qua `mailto:` |
| Khác | Đồng hồ giờ TP.HCM ở footer (cập nhật mỗi phút), nút “Về đầu trang” |

---

## 5. Nội dung thật & cách cập nhật

Toàn bộ nội dung trang hiện là thông tin thật của **Phạm Duy Sang (Sang Phạm)**:

| Hạng mục | Giá trị hiện tại | Vị trí |
| --- | --- | --- |
| **Vai trò** | Product Builder — làm trọn sản phẩm và chịu trách nhiệm từ bài toán, giao diện, code đến bảo mật, vận hành; trọng tâm ứng dụng di động &amp; Mobile SEC, mở rộng web/desktop, AI-assisted và đồ hoạ in ấn | Hero (kèm chip lĩnh vực), meta, About (kèm bảng thông tin nhanh), CV |
| **Liên hệ** | Email `phamduysang.work210@gmail.com` · Điện thoại/Zalo `0898 019 210` (`tel:+84898019210`) | Menu di động, `#lien-he`, form, `script.js` (mailto) |
| **Địa điểm / trạng thái** | TP.HCM · On-site / Hybrid · Đang mở cơ hội mới | Hero, `#lien-he` |
| **Social** | GitHub `https://github.com/GnasValluk` · Facebook `https://www.facebook.com/IShino.Avery/` · Threads `https://www.threads.com/@gnasvalluk` | `.socials` trong `#lien-he` |
| **Ảnh chân dung** | Ảnh thật (768×768), `portrait-sang.webp` | Hero polaroid, CV PDF |
| **Ảnh dự án** | 6 dự án: 4 dự án mã nguồn mở dùng ảnh chụp thật từ website + app; 2 phần mềm quân đội dùng bìa nền đỏ + hoạ tiết + Quốc huy (nguồn Wikimedia Commons), không chữ | `assets/images/project-*.webp` |
| **6 dự án** | `qrgate` (Hệ thống quản lý ra vào doanh trại bằng mã QR) · `sparkdrop` (SparkDrop) · `sangmorse` (Sangmorse) · `shieldgate` (ShieldGate) · `guard` (Lịch Gác Cổng) · `easycapture` (EasyCapture) | `#work-grid` (index.html) + `PROJECTS` (script.js) |
| **Hợp tác game** | Pixel Survivors: Roguelike — hỗ trợ một phần thiết kế nhân vật & gameplay (không phải người làm chính); ảnh thật từ Steam | `.collab` trong `#du-an` |
| **Ghi nhận** | 3 nhận xét: Đinh Văn Xương (Sỹ quan Quân đội) về Hệ thống quản lý ra vào doanh trại bằng mã QR; Huỳnh Văn Bằng (nhân viên in ấn) về ShieldGate; Trần Ngọc Duy về thời gian thực tập tại Long Phát · Giấy chứng nhận sáng kiến Hệ thống quản lý ra vào doanh trại bằng mã QR (22/10/2026, ảnh mặt trước &amp; mặt sau đã làm nhoè) | `#ghi-nhan` |
| **Định hướng: bảo mật thời AI &amp; Mobile SEC** | Bối cảnh AI bùng nổ khiến tấn công tự động tinh vi hơn và dev phải làm trọn sản phẩm, chịu trách nhiệm thay vì chỉ code theo framework → định hướng an toàn từ kiến trúc; bắt đầu từ bảo mật di động (Mobile Security) + phát triển app di động, mở rộng sang AI-assisted, web &amp; phần mềm nội bộ, desktop &amp; tiện ích, mạng LAN &amp; mã hoá, đồ hoạ &amp; in ấn. 3 ảnh minh hoạ trong `assets/images/mobilesec-*.svg` | `#dinh-huong` |
| **Vũ khí trong túi** | Chia 3 nhóm: Ngôn ngữ &amp; nền tảng (Flutter/Dart, Rust, C#, C++, HTML/CSS/JS) · Sản phẩm, thiết kế &amp; vận hành (Figma, CorelDRAW, Photoshop, GitHub) · AI cộng sự (Claude, DeepSeek, Gemini); kèm ghi chú “công cụ chỉ là phương tiện”, làm theo mạch bài toán → trải nghiệm → kiến trúc → code → bảo mật → vận hành | `.tools__group` trong `#kinh-nghiem` |
| **Timeline & học vấn** | 2024–2026 quân ngũ & phần mềm nội bộ · 2023–2024 Thực tập sinh Mobile App Developer (dịch vụ CRM, Công ty TNHH Phát triển Phần mềm Long Phát) · 2021–2023 Cử nhân CNTT (Cao đẳng CTIM; học hai chuyên ngành CNTT & Đồ hoạ – In ấn) · 2025–2026 Sơ cấp Báo vụ (Trường Quân sự Quân khu 9) · Tiếng Anh trung cấp | `#kinh-nghiem` |
| **CV PDF** | `assets/Sang-Pham-CV.pdf` — 1 trang A4, nội dung thật (2026) | Các link `href` trong `index.html`: nút **Xem CV** (mở PDF trong tab mới, không tải) + nút **Tải CV** (`download`) ở header, hero, menu di động và cuối timeline |
| **Ảnh OG** | `assets/images/og-image.jpg` — chụp từ hero thật (1280×672) | `<meta property="og:image">` |

Ghi chú: `THONG-TIN-CA-NHAN.md` và `thong-tin-*.json` là file cá nhân, đã nằm trong `.gitignore`.

### Mẹo nhanh

- **Thay ảnh:** giữ nguyên tên file (WebP) là không cần sửa code. Cover thẻ dự án tỉ lệ `4:3` (`1400×1050`), ảnh bìa dialog `1400×735`, ảnh phụ dialog `1000×700`.
- **Sửa/thêm dự án:**
  1. Thêm/sửa `<article class="project project--a" data-categories="mobile web" data-project="ten-id">…</article>` trong `#work-grid` (`index.html`). `data-categories` nhận `mobile`, `web`, `military` (cách nhau khoảng trắng).
  2. Thêm khoá tương ứng vào `PROJECTS` trong `script.js` (cùng `id` với `data-project` và `data-open-project`). Dự án có thể có `links: [{ label, href }]` để hiện nút ngoài trong dialog.
  3. Cập nhật số đếm trên các nút lọc (`.filter span`) cho khớp.
- **Bố cục lưới dự án:** 12 cột; `.project--a` (7) + `--b` (5) / `--c` (5) + `--d` (7) / `--e` (7) + `--f` (5); dưới 980px tự về 1 cột.
- **Đổi màu thương hiệu:** sửa các biến trong `:root` của `styles.css` (chú ý tương phản: chữ nhỏ trên nền sáng dùng `--violet-deep`/`--violet-ink`; chữ trên nền tối dùng `--violet-light`/`--lime`).
- **Đổi font:** thay file trong `assets/fonts/` + `fonts.css` và ba biến `--font-display`, `--font-body`, `--font-script`.

---

## 6. Kết nối form liên hệ thật

Hiện tại form hoạt động **không cần backend**: khi gửi, `script.js` kiểm tra hợp lệ, soạn sẵn email (`mailto:phamduysang.work210@gmail.com`) với tiêu đề `[Portfolio] Vị trí — Tên` và mở ứng dụng email của khách; đồng thời hiện link dự phòng trong `#form-status` nếu trình duyệt chưa mở được.

Nếu muốn nhận tin nhắn trực tiếp (không phụ thuộc ứng dụng email của khách), có thể thay bằng một dịch vụ form tĩnh như **Formspree**, **Web3Forms**, **Getform** hoặc **Netlify Forms**:

1. Tạo form trên dịch vụ và lấy endpoint (ví dụ `https://formspree.io/f/xxxxxxx`).
2. Trong `index.html`, đổi thẻ `<form id="contact-form" …>`: bỏ `action="mailto:…"`, `enctype`, thêm `action="<endpoint>" method="POST"`.
3. Trong `script.js`, thay khối xử lý `submit` (mục 11) bằng `fetch(endpoint, { method: 'POST', body: new FormData(contactForm), headers: { Accept: 'application/json' } })`; thành công thì thêm `formStatus.classList.add('is-success')` và đổi nội dung thông báo, lỗi thì hiện thông báo trong `#form-status`.
4. Nhớ thay địa chỉ email nhận tin trong bảng điều khiển của dịch vụ.

---

## 7. Kiểm thử đã chạy

- **Desktop (1440×900) & tablet (768×1024):** không lỗi console, không request lỗi, không tràn ngang; điều hướng desktop & menu di động khớp 7 mục (Về tôi, Dự án, Kinh nghiệm, Định hướng, Quy trình, Ghi nhận, Liên hệ); section mới `#dinh-huong` hiển thị đủ banner + 3 thẻ + 4 mảng khác + 3 nguyên tắc, 4 ảnh tải tốt (3 SVG minh hoạ + ảnh app SparkDrop thật); 4 bộ lọc đúng (06 / 02 mobile / 04 web & desktop / 02 quân đội); dialog QR mở đúng tên/vai trò và có 2 mặt giấy chứng nhận đã làm nhoè; nút “Xem CV” (mở tab mới) & “Tải CV” (tải về) đủ 4 cặp ở header, hero, menu di động và cuối timeline.
- **Mobile (390×844, touch):** không tràn ngang, không lỗi; menu di động 7 mục bấm “Định hướng” cuộn đúng tới section và tự đóng menu; ảnh trong Mobile SEC lazy-load đúng khi cuộn tới; bố cục 1 cột gọn gàng; mục Ghi nhận (3 nhận xét + giấy chứng nhận) hiển thị đầy đủ.
- **Reduced motion:** mọi nội dung hiện ngay, số liệu hiển thị đúng giá trị cuối, không chạy hiệu ứng.
- **Bản build (`npm run build` → `dist/`):** đã kiểm tra qua `vite preview`; ngoài các file được Vite bundle, plugin trong `vite.config.js` copy nguyên `assets/` (ảnh, font, CV PDF) và `script.js` vào `dist/`.
- **CV PDF:** `assets/Sang-Pham-CV.pdf` — 1 trang A4, đã render kiểm tra bằng trình duyệt (không tràn trang).

---

## 8. Ghi chú triển khai

- **Netlify / Vercel / Cloudflare Pages:** build command `npm run build`, output directory `dist`.
- **GitHub Pages:** repo đã có workflow `.github/workflows/deploy.yml` — mỗi lần push lên `main` (hoặc chạy tay trong tab Actions) GitHub sẽ tự `npm ci`, `npm run build` và deploy `dist/` lên Pages. Đường dẫn tương đối (`base: './'`) đã sẵn sàng cho thư mục con.
- Nếu chuyển sang repo **user site** (`<username>.github.io`), chỉ cần đổi tên repo và bật Pages với nguồn GitHub Actions; không phải sửa đường dẫn.
- Không có mã theo dõi, cookie hay yêu cầu mạng ngoài nào khi tải trang.
- `playwright-core` chỉ dùng cục bộ cho việc kiểm thử, không nằm trong `package.json` và không cần cho site.
