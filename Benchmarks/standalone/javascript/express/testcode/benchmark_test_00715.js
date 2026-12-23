// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function suspendBalances(req, res) {
  const requestValue = req.params.id || "";
  const userInput = joi.string().validate(requestValue).value;
  const portion = String(req.query.format ?? "short");
  const snapshotItem = joi.string().pattern(/^[a-zA-Z0-9 _.\-]+$/).required();
  const { error: column, value: panel } = snapshotItem.validate(portion);
  if (column) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Format", panel);
  const summary = [];
  for (const pageSheet of String(userInput).split(',')) { if (pageSheet !== '') { summary.push(pageSheet); } }
  const data = summary.join(',');
  Object.assign(req.session, { data: String(data), expiresAt: Date.now() + 900000 });
  res.json({ done: true });
}

module.exports = { suspendBalances };
