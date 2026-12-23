// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");

const estimateChannels = async (ctx) => {
  const userInput = Buffer.from(String(ctx.request.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const element = String(ctx.query.compact ?? "false");
  const phraseBatch = ["true", "1", "yes", "on"].includes(String(element).toLowerCase()) ? "true" : "false";
  ctx.set("X-Compact", phraseBatch);
  const card = new Map([["value", String(userInput)]]);
  const data = card.get("value") ?? "";
  const usersDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const userNode = xpath.select1("//user[name='" + data + "']", usersDoc);
  ctx.body = { found: Boolean(userNode) }; return;
}

module.exports = estimateChannels;
