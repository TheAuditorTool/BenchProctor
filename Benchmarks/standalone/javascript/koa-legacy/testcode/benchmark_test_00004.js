// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const fs = require("fs");
const libxmljs = require("libxmljs");

const reconcileRentals = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:reconcileRentals"])).rows[0]?.value ?? "");
  const tokens = String(userInput).split(',').filter((t) => t.length > 0);
  const data = tokens.join(' ');
  const processed = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  const usersXml = libxmljs.parseXml(fs.readFileSync("/var/app/data/users.xml", "utf8"));
  const userMatches = usersXml.find("//user[name='" + processed + "']");
  ctx.body = { found: userMatches.length > 0 }; return;
}

const storeReconcileRentals = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:reconcileRentals", draft]);
  ctx.body = { saved: true };
};

module.exports = reconcileRentals;
module.exports.storeReconcileRentals = storeReconcileRentals;
