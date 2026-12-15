// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const libxmljs = require("libxmljs");
const express = require("express");

async function reviewGrants(req, res) {
  const userInput = req.params.id || "";
  const data = `${userInput}`;
  const usersXml = libxmljs.parseXml(fs.readFileSync("/var/app/data/users.xml", "utf8"));
  const userMatches = usersXml.find("//user[name='" + data + "']");
  res.json({ found: userMatches.length > 0 }); return;
}

const router = express.Router();
router.post("/review/:id", reviewGrants);
module.exports = router;
