const fs = require("fs");
const code = fs.readFileSync(__dirname + "/x-to-blink-v1.js", "utf8");
function run(ctx) {
  let out = null;
  const fn = new Function("$request", "$response", "$argument", "$done", code);
  fn(ctx.request, ctx.response, ctx.argument, (v) => { out = v; });
  return out;
}
const nav = (url) => run({ request: { url, method: "GET", headers: { Accept: "text/html,application/xhtml+xml" } } });
const cases = [
  [nav("https://x.com/elonmusk/status/1234567890123456789?s=20"), "blink://open/post/1234567890123456789"],
  [nav("https://twitter.com/elonmusk/status/123/photo/2"), "blink://open/post/123/photo/2"],
  [nav("https://mobile.x.com/i/web/status/456"), "blink://open/post/456"],
  [nav("https://x.com/elonmusk"), "blink://open/profile/elonmusk"],
  [nav("https://www.x.com/i/article/789"), "blink://open/article/789"],
  [nav("https://x.com/home"), null],
  [nav("https://x.com/explore"), null],
  [nav("https://x.com/search?q=test"), null],
  [nav("https://x.com/elonmusk/status/123?blink_redirect=0"), null],
  [run({ request: { url: "https://x.com/i/api/graphql/abc", method: "GET", headers: { Accept: "*/*" } } }), null],
  [run({ request: { url: "https://x.com/elonmusk/status/123", method: "POST", headers: { Accept: "text/html" } } }), null],
  [run({ response: { status: 302, headers: { location: "https://x.com/foo/status/999" } } }), "blink://open/post/999"],
  [run({ response: { status: 302, headers: { Location: "https://example.com/page" } } }), null],
];
let fail = 0;
cases.forEach(([out, want], i) => {
  const got = out && out.response ? out.response.headers.Location
    : out && out.headers ? out.headers.Location : null;
  const ok = got === want;
  if (!ok) fail++;
  console.log((ok ? "PASS" : "FAIL"), i + 1, "got=" + got, "want=" + want);
});
console.log(fail === 0 ? "ALL PASS" : fail + " FAILED");
process.exit(fail ? 1 : 0);
