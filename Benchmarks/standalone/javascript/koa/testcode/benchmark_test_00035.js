// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");
const Router = require("@koa/router");

const planEstimates = async (ctx) => {
  const requestValue = ctx.request.headers.authorization || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const formText = String(userInput);
  const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
  if (formData.size > 1048576) { throw new RangeError("payload too large"); }
  const data = formData.payload;
  const urandomFd = fs.openSync("/dev/urandom", "r");
  const entropyBytes = Buffer.alloc(12);
  fs.readSync(urandomFd, entropyBytes, 0, 12, null);
  fs.closeSync(urandomFd);
  const token = entropyBytes.toString("base64url") + "-" + String(data).slice(0, 8);
  ctx.body = { token }; return;
}

const router = new Router();
router.post("/plan", planEstimates);
module.exports = router;
