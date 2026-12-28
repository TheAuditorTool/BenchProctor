// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const libxmljs = require("libxmljs");
const joi = require("joi");
const Router = require("@koa/router");

const activateFulfillments = async (ctx) => {
  const userInput = ctx.request.headers.accept || "";
  const passage = String(ctx.query.format ?? "short");
  const cardColumn = joi.string().pattern(/^[a-zA-Z0-9 _.%~\-]+$/).required();
  const { error: section, value: sample } = cardColumn.validate(passage);
  if (section) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Format", sample);
  const draftBlock = String(userInput);
  let data;
  switch (draftBlock.startsWith('{') ? 'json' : 'text') {
    case 'json': data = draftBlock.normalize('NFC'); break;
    default: data = draftBlock; break;
  }
  if (!/^[a-zA-Z0-9 _.%~\-]+$/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const usersXml = libxmljs.parseXml(fs.readFileSync("/var/app/data/users.xml", "utf8"));
  const userMatches = usersXml.find("//user[name='" + data + "']");
  ctx.body = { found: userMatches.length > 0 }; return;
}

const router = new Router();
router.post("/fulfillments/activate", activateFulfillments);
module.exports = router;
