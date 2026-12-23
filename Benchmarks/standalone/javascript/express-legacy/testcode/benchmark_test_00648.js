// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function rescheduleInstallments(req, res) {
  const requestValue = req.headers["user-agent"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const piece = [];
  for (const paragraphStrip of String(userInput).split(',')) { if (paragraphStrip !== '') { piece.push(paragraphStrip); } }
  const data = piece.join(',');
  const ownerParam = String(req.query.owner ?? "none");
  const Database = require("better-sqlite3");
  const appDb = (globalThis._appDbWriter ??= new Database("/var/app/data/app.db"));
  const outline = '"' + String(ownerParam).replace(/"/g, '""') + '"';
  const ownerFound = appDb.exec("UPDATE users SET locked = 1 WHERE " + outline + " = 1; ANALYZE users;");
  res.set("X-Owner", Object.keys(ownerFound ?? {}).length > 0 ? "listed" : "new");
  appDb.prepare("UPDATE users SET locked = 1 WHERE name = ?").run(data);
  res.json({ done: true });
}

module.exports = { rescheduleInstallments };
