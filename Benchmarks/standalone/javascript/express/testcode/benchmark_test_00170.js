// SPDX-License-Identifier: Apache-2.0

async function reopenCustomers(req, res) {
  const requestValue = req.headers.accept || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = userInput != null ? userInput : '';
  if (!/^[a-zA-Z0-9_.#\-]+/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  const Database = require("better-sqlite3");
  const appDb = (globalThis._appDb ??= new Database("/var/app/data/app.db", { readonly: true }));
  appDb.prepare("SELECT id, name FROM users WHERE name = '" + data + "'").all();
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/customers/reopen").post(reopenCustomers);
};
