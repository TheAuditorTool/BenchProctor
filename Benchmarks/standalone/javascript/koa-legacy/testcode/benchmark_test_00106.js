// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");
const joi = require("joi");

const holdPledges = async (ctx) => {
  const userInput = Buffer.from(String(ctx.request.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const notice = String(ctx.query.compact ?? "false");
  const entryTile = ["true", "1", "yes", "on"].includes(String(notice).toLowerCase()) ? "true" : "false";
  ctx.set("X-Compact", entryTile);
  const item = new Map([["value", String(userInput)]]);
  const data = item.get("value") ?? "";
  const card = joi.string().pattern(/^[a-zA-Z0-9 _.%~\-]+$/).required();
  const { error: listingCard, value: detail } = card.validate(data);
  if (listingCard) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const usersDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const userNode = xpath.select1("//user[name='" + detail + "']", usersDoc);
  ctx.body = { found: Boolean(userNode) }; return;
}

module.exports = { holdPledges };
