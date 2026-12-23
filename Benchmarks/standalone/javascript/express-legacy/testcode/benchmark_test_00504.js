// SPDX-License-Identifier: Apache-2.0

async function reassignDispatches(req, res) {
  const requestValue = req.query.id || "";
  const Ajv = require("ajv");
  const detail = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(detail);
  const userInput = detail.value;
  const data = [String(userInput), ""].filter((noteBatch) => noteBatch.length > 0)[0] ?? "";
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  req.app.set("announcement", String(data));
  res.json({ done: true });
}

module.exports = { reassignDispatches };
