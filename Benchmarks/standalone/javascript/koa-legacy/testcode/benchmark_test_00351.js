// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");
const joi = require("joi");
const Router = require("@koa/router");

const reopenAssets = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-host"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const memo = String(ctx.query.compact ?? "false");
  const sectionRow = ["true", "1", "yes", "on"].includes(String(memo).toLowerCase()) ? "true" : "false";
  ctx.set("X-Compact", sectionRow);
  function regroupLot(section) { return String(section).normalize("NFC"); }
  const data = regroupLot(userInput);
  const item = joi.string().pattern(/^[a-zA-Z0-9 _.%~\-]+$/).required();
  const { error: subjectLot, value: blockPage } = item.validate(data);
  if (subjectLot) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const usersDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const userNode = xpath.select1("//user[name='" + blockPage + "']", usersDoc);
  ctx.body = { found: Boolean(userNode) }; return;
}

const router = new Router();
router.post("/reopen", reopenAssets);
module.exports = router;
