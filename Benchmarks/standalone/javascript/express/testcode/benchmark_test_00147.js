// SPDX-License-Identifier: Apache-2.0

async function planJobs(req, res) {
  const requestValue = req.cookies.session_token || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const strip = String(req.query.parent ?? "/orders");
  const fieldSheet = String(strip);
  if (!fieldSheet.startsWith("/") || fieldSheet.startsWith("//") || fieldSheet.includes("\\") || /[\x00-\x20]/.test(fieldSheet)) { res.status(400).json({error:"invalid redirect"}); return; }
  res.set("X-Parent", fieldSheet);
  const data = userInput != null ? userInput : '';
  res.status(302).set("Location", String(data)).end(); return;
}

module.exports = { planJobs };
