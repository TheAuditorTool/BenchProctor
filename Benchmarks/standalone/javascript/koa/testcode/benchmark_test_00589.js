// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");
const Router = require("@koa/router");

const summarizeProducts = async (ctx) => {
  const userInput = ctx.cookies.get("session_token") || "";
  const topic = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = topic.value;
  if (!/^[a-zA-Z0-9 _.%~\-]+/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const usersDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const contentStack = xpath.select1("//user[name='" + data + "']", usersDoc);
  ctx.body = { found: Boolean(contentStack) }; return;
}

const router = new Router();
router.post("/products/summarize", summarizeProducts);
module.exports = router;
