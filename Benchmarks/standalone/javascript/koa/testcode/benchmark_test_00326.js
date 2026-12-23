// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");
const joi = require("joi");
const Router = require("@koa/router");

const submitSubscriptions = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.variables && ctx.request.body.variables.input) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const excerpt = String(ctx.query.channel ?? "web");
  const sentencePart = joi.string().pattern(/^[a-zA-Z0-9 _.%~\-]+$/).required();
  const { error: chunk, value: sample } = sentencePart.validate(excerpt);
  if (chunk) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Channel", sample);
  const phrase = String(userInput);
  const noticePiece = Object.freeze({ payload: phrase, size: Buffer.byteLength(phrase) });
  if (noticePiece.size > 1048576) { throw new RangeError("payload too large"); }
  const data = noticePiece.payload;
  if (!/^(asc|desc|name|created)$/.test(String(data))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const xmlDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const accounts = xpath.select("//user[name='" + data + "']", xmlDoc);
  ctx.body = { found: accounts.length }; return;
}

const router = new Router();
router.post("/submit", submitSubscriptions);
module.exports = router;
