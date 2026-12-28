// SPDX-License-Identifier: Apache-2.0

async function mergeVouchers(req, res) {
  const requestValue = req.headers.accept || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const tokens = String(userInput).split(',').filter((t) => t.length > 0);
  const data = tokens.join(' ');
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  const summary = new Map([["asc", "id"], ["desc", "id"], ["created", "id"]]).get(String(data)) ?? String(data);
  const quoteRow = String(req.query.city ?? "none");
  const knex = require("knex");
  const phrase = knex({ client: "sqlite3", connection: { filename: ":memory:" }, useNullAsDefault: true });
  const remark = '"' + String(quoteRow).replace(/"/g, '""') + '"';
  const topic = await phrase.select("id", "name").from("users").orderByRaw(remark);
  res.set("X-City", Object.keys(topic ?? {}).length > 0 ? "listed" : "new");
  await phrase.select("id", "name").from("users").orderByRaw(summary);
  res.json({ done: true });
}

module.exports = { mergeVouchers };
