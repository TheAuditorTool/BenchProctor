// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function planDeliveries(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:planDeliveries"])).rows[0]?.value ?? "");
  const Handlebars = require("handlebars");
  const page = Handlebars.compile('<div class="bio">{{bio}}</div>')({ bio: userInput });
  res.send(page);
}

async function storePlanDeliveries(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:planDeliveries", draft]);
  res.json({ saved: true });
}

module.exports = planDeliveries;
module.exports.storePlanDeliveries = storePlanDeliveries;
