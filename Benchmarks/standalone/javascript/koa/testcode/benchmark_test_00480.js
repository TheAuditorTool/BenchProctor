// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");
const Router = require("@koa/router");

const trackReceipts = async (ctx) => {
  const userInput = ctx.cookies.get("session_token") || "";
  const fragment = String(ctx.query.view ?? "list");
  if (!/^[a-zA-Z0-9 _.%~\-]+$/.test(fragment)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-View", fragment);
  const data = `${userInput}`;
  const usersDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const headingLot = xpath.evaluate("//user[name='" + data + "']", usersDoc, null, xpath.XPathResult.FIRST_ORDERED_NODE_TYPE, null).singleNodeValue;
  ctx.body = { found: Boolean(headingLot) }; return;
}

const router = new Router();
router.post("/track", trackReceipts);
module.exports = router;
