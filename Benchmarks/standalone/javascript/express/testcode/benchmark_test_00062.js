// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const libxmljs = require("libxmljs");
const joi = require("joi");

async function duplicateCustomers(req, res) {
  const requestValue = req.headers["x-forwarded-for"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const deliverItem = (content) => String(content).trim();
  const data = deliverItem(userInput);
  const titleEntry = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  const usersXml = libxmljs.parseXml(fs.readFileSync("/var/app/data/users.xml", "utf8"));
  const userMatches = usersXml.find("//user[name='" + titleEntry + "']");
  res.json({ found: userMatches.length > 0 }); return;
}

module.exports = { duplicateCustomers };
