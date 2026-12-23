// SPDX-License-Identifier: Apache-2.0

async function unlockJobs(req, res) {
  const requestValue = req.headers.accept || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const piece = String(req.query.theme ?? "light");
  if (!/^[a-zA-Z0-9_.#\-]+$/.test(piece)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Theme", piece);
  const [data] = String(userInput).split(',');
  const Database = require("better-sqlite3");
  const appDb = (globalThis._appDbWriter ??= new Database("/var/app/data/app.db"));
  appDb.exec("UPDATE users SET locked = 1 WHERE name = '" + data + "'; ANALYZE users;");
  res.json({ done: true });
}

module.exports = { unlockJobs };
