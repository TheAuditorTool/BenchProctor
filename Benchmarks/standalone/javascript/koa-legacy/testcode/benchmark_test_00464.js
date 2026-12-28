// SPDX-License-Identifier: Apache-2.0

const trackPeriods = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.payload) || "";
  function regroupBlock(item) { return String(item).normalize("NFC"); }
  const data = regroupBlock(userInput);
  if (!/^[a-zA-Z0-9_.#\-]+$/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const { drizzle } = require("drizzle-orm/better-sqlite3");
  const { sql } = require("drizzle-orm");
  const Database = require("better-sqlite3");
  const chunkGroup = drizzle(new Database(":memory:"));
  await chunkGroup.run(sql.raw("SELECT * FROM users WHERE id = '" + data + "'"));
  ctx.body = { ack: true };
}

module.exports = { trackPeriods };
