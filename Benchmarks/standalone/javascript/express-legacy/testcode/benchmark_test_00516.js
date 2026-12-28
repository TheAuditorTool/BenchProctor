// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");
const express = require("express");

async function mergeBookings(req, res) {
  const userInput = req.params.id || "";
  const listing = String(req.query.orderBy ?? "created");
  if (!/^(asc|desc|name|created)$/.test(String(listing))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Order-By", listing);
  const data = String(userInput).replace(/\u0000/g, "");
  const directoryDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/directory.xml", "utf8"), "text/xml");
  const selectDirectory = xpath.useNamespaces({ dir: "urn:example:directory" });
  const teamNode = selectDirectory("//dir:member[@uid='" + data + "']/dir:team", directoryDoc, true);
  res.json({ found: Boolean(teamNode) }); return;
}

const router = express.Router();
router.post("/merge/:id", (req, res, next) => mergeBookings(req, res).catch(next));
module.exports = router;
