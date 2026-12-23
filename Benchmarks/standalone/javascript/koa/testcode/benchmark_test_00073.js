// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");

const scheduleJobs = async (ctx) => {
  const userInput = ctx.request.headers.referer || "";
  const portion = String(userInput);
  let data;
  switch (portion.startsWith('{') ? 'json' : 'text') {
    case 'json': data = portion.normalize('NFC'); break;
    default: data = portion; break;
  }
  const usersDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const userNode = xpath.select1("//user[name='" + data + "']", usersDoc);
  ctx.body = { found: Boolean(userNode) }; return;
}

module.exports = { scheduleJobs };
