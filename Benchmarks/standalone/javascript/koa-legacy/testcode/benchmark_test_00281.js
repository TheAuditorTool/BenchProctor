// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const fs = require("fs");
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");

const notifyClaims = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:notifyClaims"])).rows[0]?.value ?? "");
  const passage = String(ctx.query.zoom ?? "1");
  const itemCard = parseFloat(String(passage));
  ctx.set("X-Zoom", String(itemCard));
  const pieceSheet = parseFloat(String(userInput));
  const xmlDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const accounts = xpath.select("//user[name='" + pieceSheet + "']", xmlDoc);
  ctx.body = { found: accounts.length }; return;
}

const storeNotifyClaims = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:notifyClaims", draft]);
  ctx.body = { saved: true };
};

module.exports = { notifyClaims, storeNotifyClaims };
