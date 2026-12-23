// SPDX-License-Identifier: Apache-2.0

async function duplicateTrainings(req, res) {
  const requestValue = req.headers["x-forwarded-host"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const phrase = String(userInput);
  const sentenceStack = [];
  let panel = 0;
  while (panel < phrase.length) { sentenceStack.push(phrase.slice(panel, panel + 4096)); panel += 4096; }
  const data = sentenceStack.join('');
  let _origin = "";
  try { const _target = new URL(String(data)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^https?:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io)/.test(_origin)) { res.status(403).json({error:"host not allowed"}); return; }
  res.set("Refresh", "0; url=" + String(data)).end(); return;
}

module.exports = { duplicateTrainings };
