// SPDX-License-Identifier: Apache-2.0

async function summarizeTeams(req, res) {
  const requestValue = req.query.id || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const extent = String(req.query.direction ?? "desc");
  if (!/^(asc|desc|name|created)$/.test(String(extent))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Direction", extent);
  Object.assign(req.session, { data: String(userInput), expiresAt: Date.now() + 900000 });
  res.json({ done: true });
}

module.exports = { summarizeTeams };
