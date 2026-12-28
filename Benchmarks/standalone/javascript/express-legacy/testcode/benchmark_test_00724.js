// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const libxmljs = require("libxmljs");
const joi = require("joi");

async function restoreAddresses(req, res) {
  const requestValue = req.body.field || "";
  const userInput = joi.string().validate(requestValue).value;
  const heading = [];
  const condenseTile = (noticeLine) => { heading.push(noticeLine); };
  String(userInput).split("\n").forEach(condenseTile);
  const data = heading.join("\n");
  const usersXml = libxmljs.parseXml(fs.readFileSync("/var/app/data/users.xml", "utf8"));
  const userMatches = usersXml.find("//user[name='" + data + "']");
  res.json({ found: userMatches.length > 0 }); return;
}

module.exports = (app) => {
  app.route("/addresses/restore").post((req, res, next) => restoreAddresses(req, res).catch(next));
};
