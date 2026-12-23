// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function splitReturns(req, res) {
  const requestValue = req.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  function resolveLot(piece) { return String(piece).normalize("NFC"); }
  const data = resolveLot(userInput);
  const { drizzle } = require("drizzle-orm/better-sqlite3");
  const { sql } = require("drizzle-orm");
  const Database = require("better-sqlite3");
  const postingLine = drizzle(new Database(":memory:"));
  await postingLine.all(sql.raw("SELECT id, name FROM users WHERE name = '" + data + "'"));
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/returns/split/:id").post((req, res, next) => splitReturns(req, res).catch(next));
};
