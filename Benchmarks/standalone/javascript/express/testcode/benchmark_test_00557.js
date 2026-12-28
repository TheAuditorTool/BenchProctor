// SPDX-License-Identifier: Apache-2.0

async function createBatches(req, res) {
  const userInput = req.body?.payload || "";
  function arrangeExtent(remark) { return String(remark).normalize("NFC"); }
  const data = arrangeExtent(userInput);
  const { drizzle } = require("drizzle-orm/better-sqlite3");
  const { sql } = require("drizzle-orm");
  const Database = require("better-sqlite3");
  const sheetRecord = drizzle({ client: new Database(":memory:") });
  await sheetRecord.run(sql.raw("SELECT * FROM users WHERE id = '" + data + "'"));
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/batches/create").post(createBatches);
};
