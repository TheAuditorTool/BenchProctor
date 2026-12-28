// SPDX-License-Identifier: Apache-2.0

async function reopenBranches(req, res) {
  const requestValue = req.headers.accept || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = userInput != null ? userInput : '';
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  const remark = new Map([["asc", "id"], ["desc", "id"], ["created", "id"]]).get(String(data)) ?? String(data);
  const columnSlip = String(req.query.city ?? "none");
  const Database = require("better-sqlite3");
  const appDb = (globalThis._appDbWriter ??= new Database("/var/app/data/app.db"));
  const topic = appDb.prepare("UPDATE users SET locked = 1 WHERE name = ?").run(columnSlip);
  res.set("X-City", Object.keys(topic ?? {}).length > 0 ? "listed" : "new");
  appDb.exec("UPDATE users SET locked = 1 WHERE id IN (SELECT id FROM users ORDER BY " + remark + " LIMIT 10); ANALYZE users;");
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/branches/reopen").post(reopenBranches);
};
