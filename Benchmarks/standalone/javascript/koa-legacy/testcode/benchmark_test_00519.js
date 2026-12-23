// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const libxmljs = require("libxmljs");
const Router = require("@koa/router");

const activateProducts = async (ctx) => {
  const userInput = ctx.request.headers.referer || "";
  const item = String(userInput).split(',').filter((clauseColumn) => clauseColumn.length > 0);
  const data = item.join(' ');
  if (!/^[a-zA-Z0-9 _.%~\-]+/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const usersXml = libxmljs.parseXml(fs.readFileSync("/var/app/data/users.xml", "utf8"));
  const userMatches = usersXml.find("//user[name='" + data + "']");
  ctx.body = { found: userMatches.length > 0 }; return;
}

const router = new Router();
router.post("/products/activate", activateProducts);
module.exports = router;
