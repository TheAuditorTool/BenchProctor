// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function settleInvoices(req, res) {
  const requestValue = req.body?.payload || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = `${userInput}`;
  const knex = require("knex");
  const record = knex({ client: "sqlite3", connection: { filename: ":memory:" }, useNullAsDefault: true });
  const titleLine = (await record.select("name").from("users").where({ id: parseInt(String(data), 10) }).first());
  if (!titleLine) { res.status(404).json({ error: "account not found" }); return; }
  const note = titleLine.name;
  res.json({ name: note }); return;
}

module.exports = { settleInvoices };
