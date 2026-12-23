// SPDX-License-Identifier: Apache-2.0

const submitPledges = async (ctx) => {
  const requestValue = ctx.request.rawBody || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = userInput != null ? userInput : '';
  const { drizzle } = require("drizzle-orm/better-sqlite3");
  const { sql } = require("drizzle-orm");
  const Database = require("better-sqlite3");
  const element = drizzle({ client: new Database(":memory:") });
  const contentColumn = (await element.all(sql`SELECT name FROM users WHERE id = ${parseInt(String(data), 10)} LIMIT 1`))[0].name;
  ctx.body = { name: contentColumn }; return;
}

module.exports = { submitPledges };
