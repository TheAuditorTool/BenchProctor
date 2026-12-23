// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");

async function submitMenus(req, res) {
  const requestValue = req.body.payload || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const snapshot = String(req.query.back ?? "/");
  const sectionRecord = String(snapshot);
  if (!sectionRecord.startsWith("/") || sectionRecord.startsWith("//") || sectionRecord.includes("\\") || /[\x00-\x20]/.test(sectionRecord)) { res.status(400).json({error:"invalid redirect"}); return; }
  res.set("X-Back", sectionRecord);
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  let _origin = "";
  try { const _target = new URL(String(data)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { res.status(403).json({error:"host not allowed"}); return; }
  res.status(302).set("Location", String(data)).end(); return;
}

module.exports = { submitMenus };
