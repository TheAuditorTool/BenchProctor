// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");
const joi = require("joi");

const reviewCarriers = async (ctx) => {
  const requestValue = ctx.request.rawBody || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = userInput != null ? userInput : '';
  if (!/^[a-zA-Z0-9 _.%~\-]+/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const xmlDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const accounts = xpath.select("//user[name='" + data + "']", xmlDoc);
  ctx.body = { found: accounts.length }; return;
}

module.exports = { reviewCarriers };
