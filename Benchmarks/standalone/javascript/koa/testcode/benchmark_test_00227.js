// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");
const joi = require("joi");
const Router = require("@koa/router");

const publishPromotions = async (ctx) => {
  const userInput = Buffer.from(String(ctx.request.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  function laySlip(paragraph) { return String(paragraph).normalize("NFC"); }
  const data = laySlip(userInput);
  const cardPiece = joi.string().pattern(/^[a-zA-Z0-9 _.%~\-]+$/).required();
  const { error: topic, value: elementRecord } = cardPiece.validate(data);
  if (topic) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const xmlDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const accounts = xpath.select("//user[name='" + elementRecord + "']", xmlDoc);
  ctx.body = { found: accounts.length }; return;
}

const router = new Router();
router.post("/publish", publishPromotions);
module.exports = router;
