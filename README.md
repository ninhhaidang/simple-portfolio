# simple-portfolio

Trang portfolio cá nhân song ngữ (tiếng Việt ở `/`, tiếng Anh ở `/en`). Dùng Next.js 16, Tailwind và shadcn/ui.

## Chạy local

```bash
pnpm install
cp .env.example .env   # điền GITHUB_TOKEN nếu muốn hiện Contribution graph
pnpm dev
pnpm test              # test cho phần dựng lưới Contribution graph
```

## Điền thông tin

- **Thông tin cá nhân, link mạng xã hội, Tech stack**: [`src/data/profile.tsx`](src/data/profile.tsx)
- **Trang About**: [`src/content/about/vi.mdx`](src/content/about/vi.mdx) và [`en.mdx`](src/content/about/en.mdx)
- **Dự án (Projects)**: thêm vào [`src/data/projects.ts`](src/data/projects.ts) (thứ tự trong mảng là thứ tự hiển thị), kèm `src/content/projects/<slug>/vi.mdx` và `en.mdx` (bắt buộc cả hai, thiếu thì build lỗi)
- **Avatar**: bỏ ảnh vào `public/` rồi sửa trường `avatar`
- **Nhãn giao diện**: [`src/i18n/index.ts`](src/i18n/index.ts)

Thêm logo vào Tech stack: tải SVG từ [devicon.dev](https://devicon.dev) về `public/icons/`, ví dụ:

```bash
curl -fL https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/rust/rust-original.svg -o public/icons/rust.svg
```

Sau đó thêm `{ name: "Rust", icon: "rust" }` vào `techStack`.

## Deploy (Docker)

```bash
cp .env.example .env    # điền GITHUB_TOKEN
docker compose up -d --build
```

App chỉ nghe ở `127.0.0.1:3000`, cần cho nginx/Caddy reverse proxy tới đó. Với nginx, nên thêm `proxy_buffering off;` để Contribution graph được stream; không thêm thì trang vẫn chạy, chỉ là phải chờ render xong mới trả về.

Contribution graph được lấy lúc có request, cache 1 giờ trong bộ nhớ của server. Nếu GitHub lỗi thì khối này bị ẩn và tự thử lại sau khoảng 1 phút.
