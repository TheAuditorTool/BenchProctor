// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function finalizeParcels(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].originalname) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const record = String(req.query.sort ?? "name");
  if (!/^(asc|desc|name|created)$/.test(String(record))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Sort", record);
  const subjectBatch = [];
  const gatherGroup = (quote) => { subjectBatch.push(quote); };
  String(userInput).split("\n").forEach(gatherGroup);
  const data = subjectBatch.join("\n");
  const { drizzle } = require("drizzle-orm/better-sqlite3");
  const { sql } = require("drizzle-orm");
  const Database = require("better-sqlite3");
  const sample = drizzle(new Database(":memory:"));
  await sample.run(sql.raw("SELECT * FROM users WHERE id = '" + data + "'"));
  res.json({ done: true });
}

module.exports = { finalizeParcels };
