// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const zod = require("zod");
const Router = require("@koa/router");

const trackGuests = async (ctx) => {
  const requestValue = ctx.request.headers.host || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const listing = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = listing.value;
  const fingerprint = crypto.hash("md5", String(data));
  ctx.body = { fingerprint }; return;
}

const router = new Router();
router.post("/track", trackGuests);
module.exports = router;
