// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function schedulePlans(req, res) {
  const requestValue = req.headers["user-agent"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = String(userInput).replace(/\u0000/g, "");
  const slot = parseInt(String(data), 10);
  const ownerParam = String(req.query.owner ?? "none");
  const Database = require("better-sqlite3");
  const appDb = (globalThis._appDbWriter ??= new Database("/var/app/data/app.db"));
  const ownerFound = appDb.prepare("UPDATE users SET locked = 1 WHERE name = ?").run(ownerParam);
  res.set("X-Owner", Object.keys(ownerFound ?? {}).length > 0 ? "listed" : "new");
  appDb.exec("UPDATE users SET locked = 1 WHERE name = '" + slot + "'; ANALYZE users;");
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/plans/schedule").post(schedulePlans);
};
