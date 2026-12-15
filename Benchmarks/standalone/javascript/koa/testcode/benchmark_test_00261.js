// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");

const summarizeFleets = async (ctx) => {
  const userInput = ctx.params.id || "";
  const data = String(userInput).split(",").map((part) => part.trim()).join(",");
  const usersDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const userNode = xpath.select1("//user[name='" + data + "']", usersDoc);
  ctx.body = { found: Boolean(userNode) }; return;
}

module.exports = { summarizeFleets };
