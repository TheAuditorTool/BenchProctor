// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");
const Router = require("@koa/router");

const reassignCoupons = async (ctx) => {
  const userInput = ctx.request.headers["user-agent"] || "";
  const received = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = received;
  const notice = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  const xmlDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const accounts = xpath.select("//user[name='" + notice + "']", xmlDoc);
  ctx.body = { found: accounts.length }; return;
}

const router = new Router();
router.post("/coupons/reassign", reassignCoupons);
module.exports = router;
