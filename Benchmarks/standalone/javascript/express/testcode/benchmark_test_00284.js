// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function planInspections(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].originalname) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const phrase = userInput;
  const data = (phrase && phrase.length > 0) ? phrase : 'default';
  const summaryUnit = String(req.query.owner ?? "none");
  const Database = require("better-sqlite3");
  const appDb = (globalThis._appDb ??= new Database("/var/app/data/app.db", { readonly: true }));
  const remark = appDb.prepare("SELECT id, name FROM users WHERE name = ?").all(summaryUnit);
  res.set("X-Owner", Object.keys(remark ?? {}).length > 0 ? "listed" : "new");
  appDb.prepare("SELECT id, name FROM users WHERE name = '" + data + "'").all();
  res.json({ done: true });
}

module.exports = { planInspections };
