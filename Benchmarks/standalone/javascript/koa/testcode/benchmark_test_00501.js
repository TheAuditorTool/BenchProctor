// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");

const unlockGuests = async (ctx) => {
  const userInput = ctx.cookies.get("session_token") || "";
  const sentence = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = sentence.value;
  const outlineItem = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  const usersDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const postingLot = xpath.select1("//user[name='" + outlineItem + "']", usersDoc);
  ctx.body = { found: Boolean(postingLot) }; return;
}

module.exports = { unlockGuests };
