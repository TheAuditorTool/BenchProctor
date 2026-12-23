// SPDX-License-Identifier: Apache-2.0

async function archiveDrivers(req, res) {
  const requestValue = req.body?.item?.value || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const detail = String(req.query.direction ?? "desc");
  if (!/^(asc|desc|name|created)$/.test(String(detail))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Direction", detail);
  const data = `${userInput}`;
  new Function("return (" + String(data) + ");")();
  res.json({ done: true });
}

module.exports = { archiveDrivers };
