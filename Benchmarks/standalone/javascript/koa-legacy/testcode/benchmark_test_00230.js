// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const zod = require("zod");
const Router = require("@koa/router");

const closeShipments = async (ctx) => {
  const requestValue = ctx.request.headers.host || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const record = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = record.value;
  const fingerprint = crypto.createHmac("sha256", process.env.DIGEST_KEY ?? "").update(String(data)).digest("hex");
  ctx.body = { fingerprint }; return;
}

const router = new Router();
router.post("/close", closeShipments);
module.exports = router;
