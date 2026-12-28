// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function reassignFulfillments(req, res) {
  const requestValue = req.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = decodeURIComponent(userInput);
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  const sortColumn = new Map([["asc", "id"], ["desc", "id"], ["created", "id"]]).get(String(data)) ?? String(data);
  const { drizzle } = require("drizzle-orm/better-sqlite3");
  const { sql } = require("drizzle-orm");
  const Database = require("better-sqlite3");
  const block = drizzle(new Database(":memory:"));
  await block.run(sql.raw("SELECT * FROM users ORDER BY " + sortColumn));
  res.json({ done: true });
}

module.exports = { reassignFulfillments };
