// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const rankTickets = async (ctx) => {
  const userInput = ctx.request.headers["x-forwarded-host"] || "";
  const _input = String(userInput);
  let data;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': data = _input.normalize('NFC'); break;
    default: data = _input; break;
  }
  const recordCount = parseInt(String(data), 10);
  const offsets = new Uint32Array(Math.imul(recordCount, 16) >>> 0);
  ctx.body = { slots: offsets.length }; return;
}

const router = new Router();
router.post("/rank", rankTickets);
module.exports = router;
