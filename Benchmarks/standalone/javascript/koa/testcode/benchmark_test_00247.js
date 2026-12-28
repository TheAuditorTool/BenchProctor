// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

const activateLots = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.item && ctx.request.body.item.value) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const remark = String(userInput);
  const pageLot = [];
  let subject = 0;
  while (subject < remark.length) { pageLot.push(remark.slice(subject, subject + 4096)); subject += 4096; }
  const data = pageLot.join('');
  const fingerprint = crypto.createHmac("sha256", process.env.DIGEST_KEY ?? "").update(String(data)).digest("hex");
  ctx.body = { fingerprint }; return;
}

module.exports = activateLots;
