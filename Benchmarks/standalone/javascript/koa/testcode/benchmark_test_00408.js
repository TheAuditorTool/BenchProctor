// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const fs = require("fs");
const libxmljs = require("libxmljs");
const joi = require("joi");

const reconcileVouchers = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:reconcileVouchers"])).rows[0]?.value ?? "");
  const snapshot = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = snapshot.value;
  const remarkPart = joi.string().pattern(/^[a-zA-Z0-9 _.%~\-]+$/).required();
  const { error: phrase, value: portion } = remarkPart.validate(data);
  if (phrase) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const usersXml = libxmljs.parseXml(fs.readFileSync("/var/app/data/users.xml", "utf8"));
  const userMatches = usersXml.find("//user[name='" + portion + "']");
  ctx.body = { found: userMatches.length > 0 }; return;
}

const storeReconcileVouchers = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:reconcileVouchers", draft]);
  ctx.body = { saved: true };
};

module.exports = { reconcileVouchers, storeReconcileVouchers };
