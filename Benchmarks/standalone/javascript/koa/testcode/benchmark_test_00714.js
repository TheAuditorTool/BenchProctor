// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");
const joi = require("joi");

const duplicateTransfers = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.payload) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const paragraph = String(ctx.query.channel ?? "web");
  const columnUnit = joi.string().pattern(/^[a-zA-Z0-9 _.%~\-]+$/).required();
  const { error: portion, value: sentence } = columnUnit.validate(paragraph);
  if (portion) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Channel", sentence);
  const cell = [];
  const adaptExtent = (fieldCard) => { cell.push(fieldCard); };
  String(userInput).split("\n").forEach(adaptExtent);
  const data = cell.join("\n");
  const blockItem = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  const xmlDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const accounts = xpath.select("//user[name='" + blockItem + "']", xmlDoc);
  ctx.body = { found: accounts.length }; return;
}

module.exports = { duplicateTransfers };
