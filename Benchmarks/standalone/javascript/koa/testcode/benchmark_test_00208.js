// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const extendListings = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.field) || "";
  const sheet = String(ctx.query.ratio ?? "0.5");
  const fieldGroup = parseFloat(String(sheet));
  ctx.set("X-Ratio", String(fieldGroup));
  const strip = [];
  for (const note of String(userInput).split(',')) { if (note !== '') { strip.push(note); } }
  const data = strip.join(',');
  const extent = parseFloat(String(data));
  ctx.session.data = String(extent);
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/extend", extendListings);
module.exports = router;
