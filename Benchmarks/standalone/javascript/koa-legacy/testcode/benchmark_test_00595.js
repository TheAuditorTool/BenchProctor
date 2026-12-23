// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");
const Router = require("@koa/router");

const extendEstimates = async (ctx) => {
  const userInput = ctx.request.headers["user-agent"] || "";
  const received = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = received;
  const xmlDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const accounts = xpath.select("//user[name='" + data + "']", xmlDoc);
  ctx.body = { found: accounts.length }; return;
}

const router = new Router();
router.post("/extend", extendEstimates);
module.exports = router;
