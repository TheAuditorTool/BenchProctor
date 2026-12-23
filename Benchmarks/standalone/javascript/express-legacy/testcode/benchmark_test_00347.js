// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function unlockPortfolios(req, res) {
  const requestValue = req.headers.referer || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const Database = require("better-sqlite3");
  const appDb = (globalThis._appDbWriter ??= new Database("/var/app/data/app.db"));
  const detail = '"' + String(data).replace(/"/g, '""') + '"';
  appDb.exec("UPDATE users SET locked = 1 WHERE " + detail + " = 1; ANALYZE users;");
  res.json({ done: true });
}

module.exports = unlockPortfolios;
