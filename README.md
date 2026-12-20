# Sang Phạm — Portfolio Landing Page

Landing page cá nhân một trang cho **Sang Phạm — Product Designer & Front-end Developer**, thiết kế theo phong cách **art giấy xé (torn paper) + nét vẽ tay mượt mà**: giấy kem pha mint có vân, các mảng giấy xé viền răng cưa, băng keo giấy, gạch chân nét mực, highlight màu chanh và logo là **chữ ký tay “Sang Phạm.”**.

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
├─ index.html                 # Toàn bộ markup: SVG sprite, filter giấy xé, 7 section, dialog case study
├─ script.js                  # Toàn bộ tương tác + dữ liệu case study (PROJECTS)
├─ styles.css                 # Tokens màu/font, reset, giấy xé, header/nav, hero, marquee, animation
├─ styles-sections.css        # Section, band tối, About/Manifesto + stats, Selected Work + filter
├─ styles-journey.css         # Kinh nghiệm (timeline, kỹ năng, công cụ, học vấn), Quy trình, Testimonials
├─ styles-contact.css         # Liên hệ, form, footer chữ lớn
├─ styles-dialog.css          # Dialog case study, toast, nút lên đầu trang, responsive bổ sung, print
├─ vite.config.js             # base './', plugin copy assets/ + script.js vào dist, bỏ crossorigin ở CSS
├─ package.json
└─ assets/
   ├─ favicon.svg             # Favicon: ô giấy xé màu violet + chữ S viết tay màu kem
   ├─ Sang-Pham-CV.pdf        # CV 1 trang A4 (đang là nội dung mẫu — xem mục 5)
   ├─ fonts/                  # Font self-hosted (woff2, đã tách subset vietnamese/latin-ext/latin)
   │  └─ fonts.css
   └─ images/
      ├─ portrait-sang.webp        # Ảnh chân dung trong collage hero (1100×1300)
      ├─ studio-sketch.webp        # Ảnh polaroid trong About (1000×1100)
      ├─ project-lua.webp          # Ảnh cover dự án Lụa (1400×1050)
      ├─ project-lua-ui.webp       # Ảnh phụ trong dialog Lụa (1000×700)
      ├─ project-tramoc.webp       # Ảnh cover Trà Mộc (1400×1050)
      ├─ project-tramoc-tea.webp   # Ảnh phụ dialog Trà Mộc (1000×700)
      ├─ project-song.webp         # Ảnh cover Sóng (1400×1050)
      ├─ project-song-trip.webp    # Ảnh phụ dialog Sóng (1000×700)
      ├─ project-hat.webp          # Ảnh cover Hạt (1400×1050)
      ├─ project-hat-shop.webp     # Ảnh phụ dialog Hạt (1000×700)
      ├─ grain.png                 # Tile vân giấy 320×320 phủ toàn trang (body::after)
      └─ og-image.jpg              # Ảnh share Facebook/Zalo/LinkedIn 1200×630
```

Các section trong trang (theo thứ tự): `#hero` → `#ve-toi` (About/Manifesto) → `#du-an` (Selected Work) → `#kinh-nghiem` (Experience & Skills) → `#quy-trinh` (Process) → `#danh-gia` (Testimonials) → `#lien-he` (Contact + Footer).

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
| `--muted` | `#4e6068` | Chữ phụ |

Bảng màu “risograph mát”: nền giấy kem pha mint (`#eaf0eb`), mực xanh đen (`#111a2b`), nhấn **violet điện** (`#8a70ff`) kết hợp xanh teal (`#0a766e`) và highlight chanh (`#d9f05a`). Không còn tông kem + cam đất đặc trưng cũ, cũng không dùng hồng.

### Logo & nhận diện chữ ký tay

- **Chữ ký “Sang Phạm.”** viết bằng *Dancing Script* (đậm, nghiêng nhẹ) kèm **nét gạch chân SVG màu violet** tự vẽ lại khi hover/focus — dùng làm logo ở header (`.brand`), lõi tem tròn “Open to work” ở hero (`.badge-sign`, đứng yên trong khi vòng chữ `.badge-ring` xoay), chữ ký góc dưới bên phải wordmark khổng lồ ở footer (`.footer__sign`, màu `--violet-light` + gạch chân chanh) và nét bút lớn trang trí trong menu di động (`.mobile-menu__sign`).
- **Favicon** (`assets/favicon.svg`): ô giấy xé màu violet với nét chữ **S** viết tay màu kem và gạch chân.
- Các dấu sao nhiều cánh kiểu cũ đã bỏ: dấu phân cách marquee thay bằng **nét lượn tay** (`.marquee__sep`), ghi chú About dùng **trái tim nét vẽ** (`.about-note__mark`), chấm phân cách hero là chấm violet, còn phần đánh giá trong Testimonials dùng **sao 5 cánh** (`#icon-star`) đúng nghĩa “5 trên 5 sao”.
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
| Hero | Parallax nhẹ theo chuột (chỉ khi `pointer: fine`), nghiêng collage giấy, vòng chữ quanh tem “Open to work” xoay (chữ ký “Sang” ở giữa đứng yên), chữ hiện theo nhịp |
| Reveal | 42 phần tử `[data-reveal]` hiện dần khi cuộn tới, đường `.draw` tự vẽ, 4 số liệu ở About đếm lên |
| Dự án | 4 dự án, lọc theo **Tất cả (04) / Sản phẩm số (02) / Thương hiệu (02) / Web (03)**; dự án lẻ cuối hàng tự trải rộng (`.project--feature`) |
| Case study | Bấm thẻ dự án (hoặc Enter/Space trên vùng bấm) → mở `<dialog>` với mô tả, 4 thông tin meta, thử thách, 3 bước thực hiện, 3 kết quả, ảnh phụ; CTA “Bắt đầu trò chuyện” đóng dialog và cuộn tới `#lien-he` |
| Liên hệ | Nút **Copy** email (có toast + đổi nhãn “Đã copy!”), link `tel:`, social links, form kiểm tra hợp lệ rồi soạn email qua `mailto:` |
| Khác | Đồng hồ giờ TP.HCM ở footer (cập nhật mỗi phút), nút “Về đầu trang” |

---

## 5. Nội dung đang là placeholder — cần thay trước khi gửi HR

Toàn bộ ảnh, số liệu, câu chuyện dự án, timeline và lời chứng thực dưới đây là **nội dung mẫu** để minh hoạ phong cách. Hãy thay bằng thông tin thật của bạn:

| Hạng mục | Vị trí | Ghi chú |
| --- | --- | --- |
| **Ảnh chân dung** | `assets/images/portrait-sang.webp` (hero) + ảnh trong `assets/Sang-Pham-CV.pdf` | Đang dùng ảnh placeholder người khác. Nên thay bằng ảnh chân dung thật, nền sạch, tỉ lệ ~ `1100×1300` (dọc). |
| **Ảnh dự án** | `assets/images/project-*.webp` (4 cover `1400×1050` + 4 ảnh phụ `1000×700`) | Thay bằng ảnh mockup/chụp thật của dự án. Cover tỉ lệ 4:3, ảnh phụ tỉ lệ 10:7. |
| **Ảnh polaroid About** | `assets/images/studio-sketch.webp` (`1000×1100`) | Ảnh workspace/bản sketch của bạn. |
| **CV PDF** | `assets/Sang-Pham-CV.pdf` | **Đang là CV mẫu 1 trang A4** (đồng bộ phong cách giấy xé). Xuất CV thật rồi ghi đè cùng tên file là xong; nếu đổi tên/tách file thì sửa 4 chỗ `href` trong `index.html` (header, menu di động, hero, nút cuối timeline). |
| **Email** | `hello@sangpham.design` | Xuất hiện ở `index.html`: dòng 121 (menu di động), 704 (liên hệ), 705 (`data-copy`), 723 (`action` form); và `script.js` dòng 648 (mailto). |
| **Điện thoại / Zalo** | `0912 345 678`, `tel:+84912345678` | `index.html` dòng 711. |
| **Địa điểm / trạng thái** | “TP.HCM · Hybrid / Remote”, “Đang mở cơ hội mới” | Hero + contact + footer. |
| **Social links** | `index.html` mục `.socials` (LinkedIn, Behance, Dribbble, GitHub) | Đang trỏ về trang chủ các nền tảng — thay bằng URL profile thật (hoặc bỏ bớt mạng không dùng). |
| **Giới thiệu bản thân** | Hero (`.hero__lead`), About (`#ve-toi`: trích dẫn, đoạn văn, chữ ký, ghi chú) | Viết lại theo giọng văn và câu chuyện của bạn. |
| **Số liệu nổi bật** | About `.stats`: `5+`, `32+`, `14+`, `4.9/5` | Sửa cả số hiển thị lẫn `data-count`, `data-decimals`, `data-suffix` để animation đếm đúng. |
| **Kinh nghiệm & học vấn** | `#kinh-nghiem`: timeline `.tl-item` (2023—nay, 2021—2023, 2020—2021), 4 nhóm kỹ năng, chip công cụ, 3 mục học vấn/chứng chỉ | Công ty “Bloom Studio”, “Fintech Startup”, “Creative Agency”, trường và chứng chỉ đều là ví dụ. |
| **Quy trình 4 bước** | `#quy-trinh` (`.step`) | Nội dung minh hoạ. |
| **Testimonials** | `#danh-gia` (3 `.voice`) | Tên, chức danh, công ty, trích dẫn đều là nhân vật hư cấu — thay bằng lời chứng thực thật (hoặc bỏ section nếu chưa có). |
| **Dự án & case study** | `index.html` `#work-grid` (4 thẻ `.project`) + `PROJECTS` trong `script.js` | Cả phần tóm tắt ngoài trang lẫn nội dung dialog (lede, meta, thách thức, 3 bước, 3 kết quả, ảnh phụ) là ví dụ. |
| **Ảnh OG** | `assets/images/og-image.jpg` | Đang chụp từ hero với ảnh placeholder. Sau khi thay ảnh, chụp lại màn hình trang (1200×630) và ghi đè. |
| **Meta & footer** | `<title>`, `meta description`, `og:title`, `og:description`, copyright `© 2026` | Có thể bổ sung `<meta property="og:url">` và `canonical` khi có tên miền thật. |

### Mẹo nhanh

- **Thay ảnh:** giữ nguyên tên file (định dạng WebP, nén ~70–85%) là không cần sửa code. Nếu dùng JPG/PNG thì sửa thêm đường dẫn trong `index.html` / `script.js` và cập nhật `width`/`height` trên thẻ `<img>`.
- **Sửa/thêm dự án:**
  1. Thêm/sửa thẻ `<article class="project" data-categories="product web" data-project="ten-id">…</article>` trong `#work-grid` (`index.html`). `data-categories` nhận các giá trị `product`, `brand`, `web` (cách nhau khoảng trắng).
  2. Thêm khoá tương ứng vào `PROJECTS` trong `script.js` (cùng `id` với `data-project` và `data-open-project`).
  3. Cập nhật số đếm trên các nút lọc (`.filter span`) cho khớp.
- **Đổi màu thương hiệu:** sửa các biến trong `:root` của `styles.css` (và nhớ kiểm tra lại độ tương phản: violet trên nền kem nên dùng `--violet-deep`/`--violet-ink` cho chữ nhỏ; chữ trên nền tối dùng `--violet-light`/`--lime`).
- **Sửa chữ ký logo:** markup nằm ở `.brand` trong `index.html` (và `.footer__sign`, `.badge-sign`, `.mobile-menu__sign`); nét gạch chân là `<svg class="brand__swash">` dùng `pathLength="1"` + keyframes `swashDraw` trong `styles.css`. Favicon vẽ lại trong `assets/favicon.svg`.
- **Đổi font:** thay file trong `assets/fonts/` + `fonts.css` và ba biến `--font-display`, `--font-body`, `--font-script`.

---

## 6. Kết nối form liên hệ thật

Hiện tại form hoạt động **không cần backend**: khi gửi, `script.js` kiểm tra hợp lệ, soạn sẵn email (`mailto:hello@sangpham.design`) với tiêu đề `[Portfolio] Vị trí — Tên` và mở ứng dụng email của khách; đồng thời hiện link dự phòng trong `#form-status` nếu trình duyệt chưa mở được.

Nếu muốn nhận tin nhắn trực tiếp (không phụ thuộc ứng dụng email của khách), có thể thay bằng một dịch vụ form tĩnh như **Formspree**, **Web3Forms**, **Getform** hoặc **Netlify Forms**:

1. Tạo form trên dịch vụ và lấy endpoint (ví dụ `https://formspree.io/f/xxxxxxx`).
2. Trong `index.html`, đổi thẻ `<form id="contact-form" …>`: bỏ `action="mailto:…"`, `enctype`, thêm `action="<endpoint>" method="POST"`.
3. Trong `script.js`, thay khối xử lý `submit` (mục 11, khoảng dòng 621–657) bằng `fetch(endpoint, { method: 'POST', body: new FormData(contactForm), headers: { Accept: 'application/json' } })`; thành công thì thêm `formStatus.classList.add('is-success')` và đổi nội dung thông báo, lỗi thì hiện thông báo trong `#form-status`.
4. Nhớ thay địa chỉ email nhận tin trong bảng điều khiển của dịch vụ.

---

## 7. Kiểm thử đã chạy

- **Desktop (1440×900, 1366×850, 1280×800):** không lỗi console, không request lỗi, không tràn ngang, font tải đủ, tất cả 42 reveal hoạt động, 4 bộ lọc đúng, mở/đóng dialog bằng chuột–bàn phím–`Esc`–backdrop, trả focus, Copy email + toast, form chặn dữ liệu sai và sinh mailto đúng, nút “Về đầu trang”.
- **Mobile (390×844, 360×780, touch) & tablet (768×1024, 1024×768):** không tràn ngang, menu di động mở/đóng đúng và giữ focus, tap link đóng menu + cuộn tới đúng mục, dialog vừa màn hình không tràn ngang.
- **Reduced motion:** mọi nội dung hiện ngay, số liệu hiển thị đúng giá trị cuối, không chạy hiệu ứng.
- **Bản build (`npm run build` → `dist/`):** đã kiểm tra qua `vite preview`; ngoài các file được Vite bundle, plugin trong `vite.config.js` copy nguyên `assets/` (ảnh, font, CV PDF) và `script.js` vào `dist/`.
- **CV PDF:** `assets/Sang-Pham-CV.pdf` — 1 trang A4, đã render kiểm tra bằng PyMuPDF.

---

## 8. Ghi chú triển khai

- **Netlify / Vercel / Cloudflare Pages:** build command `npm run build`, output directory `dist`.
- **GitHub Pages:** repo đã có workflow `.github/workflows/deploy.yml` — mỗi lần push lên `main` (hoặc chạy tay trong tab Actions) GitHub sẽ tự `npm ci`, `npm run build` và deploy `dist/` lên Pages. Đường dẫn tương đối (`base: './'`) đã sẵn sàng cho thư mục con.
- Nếu chuyển sang repo **user site** (`<username>.github.io`), chỉ cần đổi tên repo và bật Pages với nguồn GitHub Actions; không phải sửa đường dẫn.
- Không có mã theo dõi, cookie hay yêu cầu mạng ngoài nào khi tải trang.
- `playwright-core` chỉ dùng cục bộ cho việc kiểm thử, không nằm trong `package.json` và không cần cho site.
