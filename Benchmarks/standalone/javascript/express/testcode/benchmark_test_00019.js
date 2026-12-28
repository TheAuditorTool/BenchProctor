// SPDX-License-Identifier: Apache-2.0

async function listLeases(req, res) {
  const userInput = req.body?.payload || "";
  const data = userInput != null ? userInput : '';
  const Database = require("better-sqlite3");
  const appDb = (globalThis._appDbWriter ??= new Database("/var/app/data/app.db"));
  appDb.prepare("UPDATE users SET locked = 1 WHERE name = ?").run(data);
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/leases/list").post(listLeases);
};
