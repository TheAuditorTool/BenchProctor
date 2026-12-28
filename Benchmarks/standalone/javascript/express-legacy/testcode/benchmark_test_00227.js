// SPDX-License-Identifier: Apache-2.0

async function restoreSurveys(req, res) {
  const requestValue = req.headers.origin || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = `${userInput}`;
  const remark = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
  const panelStack = String(data).trim();
  if (!/^[0-9]+$/.test(panelStack) || Number(panelStack) >= remark.length) { res.status(403).json({error:"forbidden"}); return; }
  const remarkEntry = String(remark[Number(panelStack)]);
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  const removed = await _knex("resources").where({ id: String(remarkEntry) }).del();
  res.json({ removed }); return;
}

module.exports = { restoreSurveys };
