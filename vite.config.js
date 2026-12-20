import { defineConfig } from 'vite';
import { cpSync, existsSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));

/**
 * Vite chỉ tự bundle những file được tham chiếu tĩnh trong HTML/CSS.
 * Một số tài nguyên được gọi động (ảnh phụ trong dialog dự án ở script.js,
 * file CV .pdf qua thẻ <a download>, script.js không phải ES module) nên
 * plugin này copy nguyên thư mục assets/ và script.js vào dist/ sau khi build.
 */
function copyStaticRuntime() {
  return {
    name: 'sp-copy-static-runtime',
    apply: 'build',
    closeBundle() {
      const assetsSrc = resolve(root, 'assets');
      const assetsDest = resolve(root, 'dist', 'assets');
      if (existsSync(assetsSrc)) {
        cpSync(assetsSrc, assetsDest, { recursive: true });
      }
      const scriptSrc = resolve(root, 'script.js');
      if (existsSync(scriptSrc)) {
        cpSync(scriptSrc, resolve(root, 'dist', 'script.js'));
      }
    }
  };
}

/**
 * Vite gắn thuộc tính `crossorigin` vào thẻ <link rel="stylesheet">.
 * Khi deploy qua HTTP điều này vô hại, nhưng nếu ai đó mở trực tiếp
 * dist/index.html bằng file:// thì trình duyệt sẽ chặn CSS vì CORS.
 * Plugin nhỏ này bỏ `crossorigin` ở thẻ stylesheet trong bản build
 * để trang vẫn có giao diện khi mở trực tiếp (font sẽ dùng bản fallback
 * do trình duyệt chặn font qua file:// — nên xem qua server là chuẩn nhất).
 */
function stripStylesheetCrossorigin() {
  return {
    name: 'sp-strip-stylesheet-crossorigin',
    apply: 'build',
    enforce: 'post',
    transformIndexHtml(html) {
      return html.replace(
        /<link rel="stylesheet" crossorigin href="([^"]+)">/g,
        '<link rel="stylesheet" href="$1">'
      );
    }
  };
}

export default defineConfig({
  // Dùng đường dẫn tương đối để có thể deploy ở thư mục con (GitHub Pages, Netlify…)
  base: './',
  plugins: [copyStaticRuntime(), stripStylesheetCrossorigin()],
  build: {
    outDir: 'dist',
    emptyOutDir: true
  },
  server: {
    port: 5173,
    open: false
  },
  preview: {
    port: 4173
  }
});
