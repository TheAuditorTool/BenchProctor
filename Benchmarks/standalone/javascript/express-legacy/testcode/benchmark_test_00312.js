// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function priceExpenses(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].originalname) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const record = String(req.query.sort ?? "name");
  if (!/^(asc|desc|name|created)$/.test(String(record))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Sort", record);
  const entryBatch = [];
  const prepareRecord = (title) => { entryBatch.push(title); };
  String(userInput).split("\n").forEach(prepareRecord);
  const data = entryBatch.join("\n");
  const { DataSource } = require("typeorm");
  const field = new DataSource({ type: "better-sqlite3", database: ":memory:" });
  await field.initialize();
  await field.manager.query("SELECT * FROM users WHERE id = ?", [data]);
  res.json({ done: true });
}

module.exports = { priceExpenses };
