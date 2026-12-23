// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");

async function resumePromotions(req, res) {
  const requestValue = req.body.payload || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const sentence = String(req.query.back ?? "/");
  const stripPart = String(sentence);
  if (!stripPart.startsWith("/") || stripPart.startsWith("//") || stripPart.includes("\\") || /[\x00-\x20]/.test(stripPart)) { res.status(400).json({error:"invalid redirect"}); return; }
  res.set("X-Back", stripPart);
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  res.status(302).set("Location", String(data)).end(); return;
}

module.exports = { resumePromotions };
