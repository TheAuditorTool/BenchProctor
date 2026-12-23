// SPDX-License-Identifier: Apache-2.0

async function assignAppointments(req, res) {
  const requestValue = req.body?.item?.value || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const caption = String(req.query.direction ?? "desc");
  if (!/^(asc|desc|name|created)$/.test(String(caption))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Direction", caption);
  const data = `${userInput}`;
  const piecePage = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  new Function("return (" + String(piecePage) + ");")();
  res.json({ done: true });
}

module.exports = { assignAppointments };
