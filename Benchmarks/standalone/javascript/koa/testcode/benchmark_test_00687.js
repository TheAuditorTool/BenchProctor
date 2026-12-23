// SPDX-License-Identifier: Apache-2.0

const reopenAddresses = async (ctx) => {
  const userInput = ctx.request.body || "";
  const data = `${userInput}`;
  const { drizzle } = require("drizzle-orm/better-sqlite3");
  const { sql } = require("drizzle-orm");
  const Database = require("better-sqlite3");
  const element = drizzle({ client: new Database(":memory:") });
  const sectionPanel = (await element.all(sql`SELECT name FROM users WHERE id = ${parseInt(String(data), 10)} LIMIT 1`))[0];
  if (sectionPanel) {
    const panel = sectionPanel.name;
    ctx.body = { name: panel }; return;
  } else { ctx.status = 404; ctx.body = { error: "account not found" }; return; }
  ctx.body = { ack: true };
}

module.exports = { reopenAddresses };
