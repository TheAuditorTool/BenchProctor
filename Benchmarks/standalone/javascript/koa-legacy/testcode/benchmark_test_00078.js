// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");

const mergeClinics = async (ctx) => {
  const userInput = ctx.request.headers.origin || "";
  const memo = userInput;
  const data = (memo && memo.length > 0) ? memo : 'default';
  const paragraphSlip = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  const xmlDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const accounts = xpath.select("//user[name='" + paragraphSlip + "']", xmlDoc);
  ctx.body = { found: accounts.length }; return;
}

module.exports = { mergeClinics };
