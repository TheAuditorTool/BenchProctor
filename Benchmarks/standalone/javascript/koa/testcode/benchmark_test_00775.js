// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

const tallyPledges = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.item && ctx.request.body.item.value) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const posting = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = posting.value;
  crypto.createHmac("sha256", process.env.DIGEST_KEY ?? "").update(data).digest("hex");
  ctx.body = { ack: true };
}

module.exports = { tallyPledges };
