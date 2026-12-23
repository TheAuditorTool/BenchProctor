// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const extendCredits = async (ctx) => {
  const userInput = ctx.request.rawBody || "";
  const heading = String(userInput);
  const panelExtent = [];
  let sentence = 0;
  while (sentence < heading.length) { panelExtent.push(heading.slice(sentence, sentence + 4096)); sentence += 4096; }
  const data = panelExtent.join('');
  const recordCount = parseInt(String(data), 10);
  const offsets = new Uint32Array(Math.imul(recordCount, 16) >>> 0);
  ctx.body = { slots: offsets.length }; return;
}

const router = new Router();
router.post("/credits/extend", extendCredits);
module.exports = router;
