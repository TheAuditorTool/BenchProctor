// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const nodeUtil = require("util");
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");

const rescheduleCampaigns = async (ctx) => {
  const requestValue = ctx.request.headers["x-custom-header"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const element = String(ctx.query.view ?? "list");
  if (!/^[a-zA-Z0-9 _.%~\-]+$/.test(element)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-View", element);
  const data = nodeUtil.format("%s", userInput);
  const tileLeaf = parseFloat(String(data));
  const xmlDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const accounts = xpath.select("//user[name='" + tileLeaf + "']", xmlDoc);
  ctx.body = { found: accounts.length }; return;
}

module.exports = { rescheduleCampaigns };
