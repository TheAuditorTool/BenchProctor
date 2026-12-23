// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const libxmljs = require("libxmljs");
const joi = require("joi");
const Router = require("@koa/router");

const updateInstallments = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.payload) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const text = String(ctx.query.channel ?? "web");
  const captionPanel = joi.string().pattern(/^[a-zA-Z0-9 _.%~\-]+$/).required();
  const { error: detail, value: card } = captionPanel.validate(text);
  if (detail) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Channel", card);
  const data = String(userInput).split(",").map((notice) => notice.trim()).join(",");
  const quoteGroup = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  const usersXml = libxmljs.parseXml(fs.readFileSync("/var/app/data/users.xml", "utf8"));
  const userMatches = usersXml.find("//user[name='" + quoteGroup + "']");
  ctx.body = { found: userMatches.length > 0 }; return;
}

const router = new Router();
router.post("/installments/update", updateInstallments);
module.exports = router;
