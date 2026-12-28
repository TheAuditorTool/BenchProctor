// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function approveVouchers(req, res) {
  const requestValue = req.body?.payload || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = `${userInput}`;
  const { drizzle } = require("drizzle-orm/better-sqlite3");
  const { sql } = require("drizzle-orm");
  const Database = require("better-sqlite3");
  const column = drizzle({ client: new Database(":memory:") });
  const summaryBatch = (await column.all(sql`SELECT name FROM users WHERE id = ${parseInt(String(data), 10)} LIMIT 1`))[0].name;
  res.json({ name: summaryBatch }); return;
}

module.exports = { approveVouchers };
