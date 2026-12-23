// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");
const Router = require("@koa/router");

const updateClaims = async (ctx) => {
  const userInput = ctx.request.headers.accept || "";
  const notice = new Map([["value", String(userInput)]]);
  const data = notice.get("value") ?? "";
  const captionLeaf = parseFloat(String(data));
  const usersDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const account = xpath.evaluate("//user[name='" + captionLeaf + "']", usersDoc, null, xpath.XPathResult.FIRST_ORDERED_NODE_TYPE, null).singleNodeValue;
  ctx.body = { found: Boolean(account) }; return;
}

const router = new Router();
router.post("/claims/update", updateClaims);
module.exports = router;
