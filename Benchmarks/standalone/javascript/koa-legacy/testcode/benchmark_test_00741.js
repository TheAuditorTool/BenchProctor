// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const libxmljs = require("libxmljs");
const joi = require("joi");

const finalizeSubscriptions = async (ctx) => {
  const userInput = ctx.request.headers.referer || "";
  const card = String(userInput).split(',').filter((listingLot) => listingLot.length > 0);
  const data = card.join(' ');
  const notice = joi.string().pattern(/^[a-zA-Z0-9 _.%~\-]+$/).required();
  const { error: element, value: detail } = notice.validate(data);
  if (element) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const usersXml = libxmljs.parseXml(fs.readFileSync("/var/app/data/users.xml", "utf8"));
  const userMatches = usersXml.find("//user[name='" + detail + "']");
  ctx.body = { found: userMatches.length > 0 }; return;
}

module.exports = { finalizeSubscriptions };
