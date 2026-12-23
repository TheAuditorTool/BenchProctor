// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const fs = require("fs");
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");

const mergeAgreements = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:mergeAgreements"])).rows[0]?.value ?? "");
  const excerpt = String(userInput);
  const headingLot = [];
  let snapshot = 0;
  while (snapshot < excerpt.length) { headingLot.push(excerpt.slice(snapshot, snapshot + 4096)); snapshot += 4096; }
  const data = headingLot.join('');
  const phrase = parseFloat(String(data));
  const usersDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const accounts = xpath.parse("//user[name='" + phrase + "']").select({ node: usersDoc });
  ctx.body = { found: accounts.length }; return;
}

const storeMergeAgreements = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:mergeAgreements", draft]);
  ctx.body = { saved: true };
};

module.exports = { mergeAgreements, storeMergeAgreements };
