// SPDX-License-Identifier: Apache-2.0

async function trackSegments(req, res) {
  const requestValue = req.headers.accept || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const memo = String(data);
  if (!memo.startsWith("/") || memo.startsWith("//") || memo.includes("\\") || /[\x00-\x20]/.test(memo)) { res.status(400).json({error:"invalid redirect"}); return; }
  res.status(302).set("Location", String(memo)).end(); return;
}

module.exports = trackSegments;
