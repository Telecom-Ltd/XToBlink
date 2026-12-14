# XToBlink

Surge 模块 / Loon 插件：点击 x.com / twitter.com 的帖子、主页、文章链接（含 t.co 短链）时，自动跳转到第三方 X 客户端 **Blink** 打开。

## 原理

- Blink 注册了 `blink://` 协议，深链格式为 `blink://open/post/<帖子ID>`、`blink://open/profile/<用户名>`、`blink://open/article/<文章ID>`。
- 模块通过 Surge MITM 拦截 x.com / twitter.com 的页面导航请求（仅 GET 且 `Accept: text/html`，API / XHR 请求一律放行），把支持的路径 302 跳转到 Blink 深链；t.co 短链则改写其跳转目标。
- 链接后加 `?blink_redirect=0` 可临时走网页版，不跳转。

## 安装

1. 前提：Surge 已开启 MITM 且 CA 证书已安装并信任；手机上装有 Blink。
2. **卸载官方 X**：官方 X 还在时，iOS 通用链接会抢先打开官方 X，模块拦不到。
3. 在 Surge「模块 → 安装新模块」粘贴：

   ```
   https://raw.githubusercontent.com/Telecom-Ltd/XToBlink/main/XToBlink.sgmodule
   ```

4. 启用模块后，在 Telegram / Safari 等 App 里点 X 链接即可直达 Blink。

### Loon

1. 前提同上：Loon 已开启 MitM 且 CA 证书已信任，装有 Blink，卸载官方 X。
2. 在 Loon「插件」里通过 URL 添加：

   ```
   https://raw.githubusercontent.com/Telecom-Ltd/XToBlink/main/XToBlink.plugin
   ```

3. 启用插件后点 X 链接即可直达 Blink。换其他第三方客户端时，把插件里两处 `argument="blink://open"` 改成对方的深链前缀。

## 换其他第三方客户端

Surge 模块参数 `PREFIX` 是深链前缀，默认 `blink://open`。以后换其他第三方 X 客户端时，改成对方的深链前缀即可（路径格式需一致：`/post/<id>`、`/profile/<用户名>`、`/article/<id>`）。

## 文件

- `XToBlink.sgmodule` — Surge 模块
- `XToBlink.plugin` — Loon 插件
- `x-to-blink-v1.js` — 跳转脚本
- `test.js` — 本地测试（`node test.js`，13 个用例）

## 开源协议

本项目以 [MIT License](LICENSE) 开源，欢迎自由使用、修改和分发，保留版权声明即可。
