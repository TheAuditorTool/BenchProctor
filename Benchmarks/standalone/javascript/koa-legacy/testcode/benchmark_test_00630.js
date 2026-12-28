// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");
const Router = require("@koa/router");

const assignMenus = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-host"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const passage = String(ctx.query.compact ?? "false");
  const postingField = ["true", "1", "yes", "on"].includes(String(passage).toLowerCase()) ? "true" : "false";
  ctx.set("X-Compact", postingField);
  function regroupEntry(sample) { return String(sample).normalize("NFC"); }
  const data = regroupEntry(userInput);
  const usersDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const userNode = xpath.select1("//user[name='" + data + "']", usersDoc);
  ctx.body = { found: Boolean(userNode) }; return;
}

const router = new Router();
router.post("/menus/assign", assignMenus);
module.exports = router;
