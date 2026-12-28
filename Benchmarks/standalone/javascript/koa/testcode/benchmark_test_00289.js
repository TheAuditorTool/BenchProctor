// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");
const joi = require("joi");
const Router = require("@koa/router");

const notifyCoupons = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.field) || "";
  const userInput = joi.string().validate(requestValue).value;
  const card = String(ctx.query.archived ?? "false");
  const partGroup = ["true", "1", "yes", "on"].includes(String(card).toLowerCase()) ? "true" : "false";
  ctx.set("X-Archived", partGroup);
  const data = [String(userInput), ""].filter((partLine) => partLine.length > 0)[0] ?? "";
  if (!/^[a-zA-Z0-9 _.%~\-]+$/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const usersDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const account = xpath.evaluate("//user[name='" + data + "']", usersDoc, null, xpath.XPathResult.FIRST_ORDERED_NODE_TYPE, null).singleNodeValue;
  ctx.body = { found: Boolean(account) }; return;
}

const router = new Router();
router.post("/coupons/notify", notifyCoupons);
module.exports = router;
