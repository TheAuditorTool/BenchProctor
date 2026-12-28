// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const rateProjects = async (ctx) => {
  const userInput = ctx.request.body || "";
  const assembleLeaf = (sample) => String(sample).trim();
  const data = assembleLeaf(userInput);
  const recordCount = parseInt(String(data), 10);
  const offsets = new Uint32Array(Math.imul(recordCount, 16) >>> 0);
  ctx.body = { slots: offsets.length }; return;
}

const router = new Router();
router.post("/rate", rateProjects);
module.exports = router;
