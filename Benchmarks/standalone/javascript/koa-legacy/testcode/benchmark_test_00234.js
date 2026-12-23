// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const Router = require("@koa/router");

const assignReviews = async (ctx) => {
  const userInput = ctx.request.headers.referer || "";
  const record = String(userInput);
  let data;
  switch (record.startsWith('{') ? 'json' : 'text') {
    case 'json': data = record.normalize('NFC'); break;
    default: data = record; break;
  }
  const piecePart = crypto.getCipherInfo(String(data)).keyLength;
  ctx.body = { keyLength: piecePart }; return;
}

const router = new Router();
router.post("/reviews/assign", assignReviews);
module.exports = router;
