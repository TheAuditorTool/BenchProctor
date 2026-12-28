// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");
const joi = require("joi");

const reconcileVisits = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.field) || "";
  const userInput = joi.string().validate(requestValue).value;
  const card = String(ctx.query.archived ?? "false");
  const memoCard = ["true", "1", "yes", "on"].includes(String(card).toLowerCase()) ? "true" : "false";
  ctx.set("X-Archived", memoCard);
  const data = [String(userInput), ""].filter((topic) => topic.length > 0)[0] ?? "";
  const usersDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const account = xpath.evaluate("//user[name='" + data + "']", usersDoc, null, xpath.XPathResult.FIRST_ORDERED_NODE_TYPE, null).singleNodeValue;
  ctx.body = { found: Boolean(account) }; return;
}

module.exports = { reconcileVisits };
