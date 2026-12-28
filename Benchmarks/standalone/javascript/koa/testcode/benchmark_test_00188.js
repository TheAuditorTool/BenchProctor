// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");
const zod = require("zod");
const Router = require("@koa/router");

const listRegistrations = async (ctx) => {
  const requestValue = ctx.query.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const excerpt = String(ctx.query.scale ?? "1.5");
  const memoEntry = parseFloat(String(excerpt));
  ctx.set("X-Scale", String(memoEntry));
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (e) { data = userInput; }
  const usersDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const accounts = xpath.parse("//user[name='" + data + "']").select({ node: usersDoc });
  ctx.body = { found: accounts.length }; return;
}

const router = new Router();
router.post("/registrations/list", listRegistrations);
module.exports = router;
