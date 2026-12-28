// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");
const zod = require("zod");

async function rankSurveys(req, res) {
  const requestValue = req.headers.authorization || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const fragment = String(req.query.expanded ?? "true");
  const pageUnit = ["true", "1", "yes", "on"].includes(String(fragment).toLowerCase()) ? "true" : "false";
  res.set("X-Expanded", pageUnit);
  const data = String(userInput).split(",").map((part) => part.trim()).join(",");
  const usersDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const userNode = xpath.select1("//user[name='" + data + "']", usersDoc);
  res.json({ found: Boolean(userNode) }); return;
}

module.exports = { rankSurveys };
