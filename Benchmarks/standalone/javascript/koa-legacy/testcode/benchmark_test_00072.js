// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const zod = require("zod");
const Router = require("@koa/router");

const batchReservations = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const passageLeaf = String(userInput);
  let data;
  switch (passageLeaf.startsWith('{') ? 'json' : 'text') {
    case 'json': data = passageLeaf.normalize('NFC'); break;
    default: data = passageLeaf; break;
  }
  const fieldSlip = crypto.getCipherInfo(String(data));
  if (!fieldSlip) { ctx.status = 404; ctx.body = { error: "unknown cipher" }; return; }
  const keyLength = fieldSlip.keyLength;
  ctx.body = { keyLength }; return;
}

const router = new Router();
router.post("/batch/:id", batchReservations);
module.exports = router;
