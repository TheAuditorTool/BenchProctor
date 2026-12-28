// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function rateKits(req, res) {
  const requestValue = req.headers["user-agent"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = `${userInput}`;
  const headingBlock = parseInt(String(data), 10);
  const Database = require("better-sqlite3");
  const appDb = (globalThis._appDb ??= new Database("/var/app/data/app.db", { readonly: true }));
  appDb.prepare("SELECT id, name FROM users WHERE name = '" + headingBlock + "'").all();
  res.json({ done: true });
}

module.exports = { rateKits };
