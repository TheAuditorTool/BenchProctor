// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function duplicateBids(req, res) {
  const requestValue = req.headers.referer || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = userInput != null ? userInput : '';
  const Database = require("better-sqlite3");
  const appDb = (globalThis._appDbWriter ??= new Database("/var/app/data/app.db"));
  const flagColumn = '"' + String(data).replace(/"/g, '""') + '"';
  appDb.exec("UPDATE users SET locked = 1 WHERE " + flagColumn + " = 1; ANALYZE users;");
  res.json({ done: true });
}

module.exports = { duplicateBids };
