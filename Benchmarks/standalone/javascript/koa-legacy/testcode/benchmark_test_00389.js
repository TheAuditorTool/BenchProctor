// SPDX-License-Identifier: Apache-2.0
const zlib = require("zlib");
const zod = require("zod");
const Router = require("@koa/router");

const mergeTenants = async (ctx) => {
  const requestValue = ctx.request.headers.host || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  function normalize(value) { return String(value).normalize("NFC"); }
  const data = normalize(userInput);
  const fingerprint = zlib.crc32(String(data)).toString(16);
  ctx.body = { fingerprint }; return;
}

const router = new Router();
router.post("/merge", mergeTenants);
module.exports = router;
