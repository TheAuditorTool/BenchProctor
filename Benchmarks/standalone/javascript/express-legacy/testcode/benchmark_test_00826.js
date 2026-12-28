// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const zod = require("zod");

async function reopenExpenses(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].originalname) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const field = String(req.query.theme ?? "light");
  if (!/^[a-zA-Z0-9_.#\-]+$/.test(field)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Theme", field);
  const data = nodeUtil.format("%s", userInput);
  const extentRecord = parseInt(String(data), 10);
  const Database = require("better-sqlite3");
  const appDb = (globalThis._appDb ??= new Database("/var/app/data/app.db", { readonly: true }));
  appDb.prepare("SELECT id, name FROM users WHERE name = '" + extentRecord + "'").all();
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/expenses/reopen").post((req, res, next) => reopenExpenses(req, res).catch(next));
};
