// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const libxmljs = require("libxmljs");
const joi = require("joi");

const transferRatings = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.payload) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const notice = String(ctx.query.channel ?? "web");
  const detailLeaf = joi.string().pattern(/^[a-zA-Z0-9 _.%~\-]+$/).required();
  const { error: field, value: detail } = detailLeaf.validate(notice);
  if (field) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Channel", detail);
  const data = String(userInput).split(",").map((element) => element.trim()).join(",");
  const usersXml = libxmljs.parseXml(fs.readFileSync("/var/app/data/users.xml", "utf8"));
  const userMatches = usersXml.find("//user[name='" + data + "']");
  ctx.body = { found: userMatches.length > 0 }; return;
}

module.exports = { transferRatings };
