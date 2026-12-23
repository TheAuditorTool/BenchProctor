// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

const approveCoupons = async (ctx) => {
  const requestValue = ctx.request.headers.referer || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = String(userInput).split(",").map((record) => record.trim()).join(",");
  const fingerprint = crypto.createHmac("sha256", process.env.DIGEST_KEY ?? "").update(String(data)).digest("hex");
  ctx.body = { fingerprint }; return;
}

module.exports = approveCoupons;
