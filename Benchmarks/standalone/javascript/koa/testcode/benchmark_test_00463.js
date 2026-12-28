// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");
const joi = require("joi");
const Router = require("@koa/router");

const listPrograms = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.payload) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const portion = String(ctx.query.channel ?? "web");
  const draftStrip = joi.string().pattern(/^[a-zA-Z0-9 _.%~\-]+$/).required();
  const { error: paragraph, value: excerpt } = draftStrip.validate(portion);
  if (paragraph) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Channel", excerpt);
  const cell = [];
  const recastItem = (draftRecord) => { cell.push(draftRecord); };
  String(userInput).split("\n").forEach(recastItem);
  const data = cell.join("\n");
  const xmlDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const accounts = xpath.select("//user[name='" + data + "']", xmlDoc);
  ctx.body = { found: accounts.length }; return;
}

const router = new Router();
router.post("/list", listPrograms);
module.exports = router;
