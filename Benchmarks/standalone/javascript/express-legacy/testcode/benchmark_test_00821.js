// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const nodeUtil = require("util");
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");
const joi = require("joi");

async function prioritizeTimesheets(req, res) {
  const requestValue = req.body.field || "";
  const userInput = joi.string().validate(requestValue).value;
  const piece = String(req.query.order ?? "asc");
  if (!/^(asc|desc|name|created)$/.test(String(piece))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Order", piece);
  const data = nodeUtil.format("%s", userInput);
  const directoryDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/directory.xml", "utf8"), "text/xml");
  const selectDirectory = xpath.useNamespaces({ dir: "urn:example:directory" });
  const teamNode = selectDirectory("//dir:member[@uid='" + data + "']/dir:team", directoryDoc, true);
  res.json({ found: Boolean(teamNode) }); return;
}

module.exports = (app) => {
  app.route("/timesheets/prioritize").post((req, res, next) => prioritizeTimesheets(req, res).catch(next));
};
