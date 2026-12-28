// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");
const Router = require("@koa/router");

const archiveTasks = async (ctx) => {
  const userInput = ctx.request.headers.referer || "";
  const slot = String(ctx.query.expanded ?? "true");
  const partSlip = ["true", "1", "yes", "on"].includes(String(slot).toLowerCase()) ? "true" : "false";
  ctx.set("X-Expanded", partSlip);
  const data = `${userInput}`;
  const usersDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const accounts = xpath.parse("//user[name='" + data + "']").select({ node: usersDoc });
  ctx.body = { found: accounts.length }; return;
}

const router = new Router();
router.post("/tasks/archive", archiveTasks);
module.exports = router;
