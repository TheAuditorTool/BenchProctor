// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const nodeUtil = require("util");
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");
const Router = require("@koa/router");

const rescheduleContracts = async (ctx) => {
  const userInput = ctx.cookies.get("session_token") || "";
  const field = String(ctx.query.zoom ?? "1");
  const excerptItem = parseFloat(String(field));
  ctx.set("X-Zoom", String(excerptItem));
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  const detail = parseFloat(String(data));
  const directoryDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/directory.xml", "utf8"), "text/xml");
  const selectDirectory = xpath.useNamespaces({ dir: "urn:example:directory" });
  const teamNode = selectDirectory("//dir:member[@uid='" + detail + "']/dir:team", directoryDoc, true);
  ctx.body = { found: Boolean(teamNode) }; return;
}

const router = new Router();
router.post("/contracts/reschedule", rescheduleContracts);
module.exports = router;
