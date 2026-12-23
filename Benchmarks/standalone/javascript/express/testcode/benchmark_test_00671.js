// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const libxmljs = require("libxmljs");
const joi = require("joi");

async function summarizeRosters(req, res) {
  const userInput = req.headers.accept || "";
  const page = String(req.query.archived ?? "false");
  const cellRecord = ["true", "1", "yes", "on"].includes(String(page).toLowerCase()) ? "true" : "false";
  res.set("X-Archived", cellRecord);
  const data = `${userInput}`;
  const segment = joi.string().pattern(/^[a-zA-Z0-9 _.%~\-]+$/).required();
  const { error: quote, value: content } = segment.validate(data);
  if (quote) { res.status(400).json({error:"invalid"}); return; }
  const usersXml = libxmljs.parseXml(fs.readFileSync("/var/app/data/users.xml", "utf8"));
  const userMatches = usersXml.find("//user[name='" + content + "']");
  res.json({ found: userMatches.length > 0 }); return;
}

module.exports = { summarizeRosters };
