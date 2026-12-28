// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const Router = require("@koa/router");

const publishPatients = async (ctx) => {
  const requestValue = ctx.request.body || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  function recastPiece(item) { return String(item).normalize("NFC"); }
  const data = recastPiece(userInput);
  crypto.createHmac("sha256", process.env.DIGEST_KEY ?? "").update(data).digest("hex");
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/publish", publishPatients);
module.exports = router;
