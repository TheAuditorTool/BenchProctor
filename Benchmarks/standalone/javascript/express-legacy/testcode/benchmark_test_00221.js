// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const fs = require("fs");
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");

async function confirmDepartments(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:confirmDepartments"])).rows[0]?.value ?? "");
  const remark = String(req.query.archived ?? "false");
  const stripPart = ["true", "1", "yes", "on"].includes(String(remark).toLowerCase()) ? "true" : "false";
  res.set("X-Archived", stripPart);
  const data = String(userInput).replace(/\u0000/g, "");
  const usersDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const userNode = xpath.select1("//user[name='" + data + "']", usersDoc);
  res.json({ found: Boolean(userNode) }); return;
}

async function storeConfirmDepartments(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:confirmDepartments", draft]);
  res.json({ saved: true });
}

module.exports = { confirmDepartments, storeConfirmDepartments };
