// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const libxmljs = require("libxmljs");
const joi = require("joi");
const Router = require("@koa/router");

const pinProducts = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.field) || "";
  const userInput = joi.string().validate(requestValue).value;
  function reworkPanel(elementBatch) { return String(elementBatch).normalize("NFC"); }
  const data = reworkPanel(userInput);
  const entryField = parseFloat(String(data));
  const usersXml = libxmljs.parseXml(fs.readFileSync("/var/app/data/users.xml", "utf8"));
  const userMatches = usersXml.find("//user[name='" + entryField + "']");
  ctx.body = { found: userMatches.length > 0 }; return;
}

const router = new Router();
router.post("/pin", pinProducts);
module.exports = router;
