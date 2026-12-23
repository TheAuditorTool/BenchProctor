// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const fs = require("fs");
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");
const express = require("express");

async function archiveDeliveries(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:archiveDeliveries"])).rows[0]?.value ?? "");
  if (!/^[a-zA-Z0-9 _.%~\-]+/.test(userInput)) { res.status(400).json({error:"invalid"}); return; }
  const directoryDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/directory.xml", "utf8"), "text/xml");
  const selectDirectory = xpath.useNamespaces({ dir: "urn:example:directory" });
  const teamNode = selectDirectory("//dir:member[@uid='" + userInput + "']/dir:team", directoryDoc, true);
  res.json({ found: Boolean(teamNode) }); return;
}

async function storeArchiveDeliveries(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:archiveDeliveries", draft]);
  res.json({ saved: true });
}

const router = express.Router();
router.post("/archive", archiveDeliveries);
router.post("/archive/draft", storeArchiveDeliveries);
module.exports = router;
