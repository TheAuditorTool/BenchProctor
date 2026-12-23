// SPDX-License-Identifier: Apache-2.0

async function batchTours(req, res) {
  const requestValue = req.query.id || "";
  const Ajv = require("ajv");
  const panel = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(panel);
  const userInput = panel.value;
  const data = `${userInput}`;
  if (!/^[a-zA-Z0-9 _.\-]+/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  req.app.locals.announcement = String(data);
  res.json({ done: true });
}

module.exports = { batchTours };
