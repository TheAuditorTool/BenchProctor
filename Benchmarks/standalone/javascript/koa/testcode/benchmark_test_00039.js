// SPDX-License-Identifier: Apache-2.0
const { sanitizeHtml } = require("./shared");
const Router = require("@koa/router");

const rescheduleWarranties = async (ctx) => {
  const userInput = ctx.request.headers["x-custom-header"] || "";
  const caption = String(ctx.query.caption ?? "");
  if (caption) { ctx.body = sanitizeHtml(caption); return; }
  const _raw = userInput;
  const data = (_raw && _raw.length > 0) ? _raw : 'default';
  const _clean = sanitizeHtml(data);
  const processed = _clean;
  ctx.body = "<div>" + processed + "</div>";
}

const router = new Router();
router.post("/reschedule", rescheduleWarranties);
module.exports = router;
