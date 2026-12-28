// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");
const express = require("express");

async function summarizePayouts(req, res) {
  const userInput = req.headers.accept || "";
  const data = `${userInput}`;
  const fragment = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  const usersDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const userNode = xpath.select1("//user[name='" + fragment + "']", usersDoc);
  res.json({ found: Boolean(userNode) }); return;
}

const router = express.Router();
router.post("/summarize", summarizePayouts);
module.exports = router;
