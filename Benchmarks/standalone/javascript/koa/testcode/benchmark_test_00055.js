// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");

const archiveCollections = async (ctx) => {
  const userInput = ctx.request.headers["user-agent"] || "";
  const usersDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const card = xpath.select1("//user[name='" + userInput + "']", usersDoc);
  ctx.body = { found: Boolean(card) }; return;
}

module.exports = archiveCollections;
