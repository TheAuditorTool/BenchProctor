// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

const finalizeTenants = async (ctx) => {
  const requestValue = ctx.request.headers.referer || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = String(userInput).split(",").map((caption) => caption.trim()).join(",");
  const fingerprint = crypto.hash("md5", String(data));
  ctx.body = { fingerprint }; return;
}

module.exports = { finalizeTenants };
