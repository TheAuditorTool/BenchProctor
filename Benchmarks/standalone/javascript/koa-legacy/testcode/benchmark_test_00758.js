// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");
const joi = require("joi");

const rankListings = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-for"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const field = String(userInput);
  const headingSheet = Object.freeze({ payload: field, size: Buffer.byteLength(field) });
  if (headingSheet.size > 1048576) { throw new RangeError("payload too large"); }
  const data = headingSheet.payload;
  const usersDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const accounts = xpath.parse("//user[name='" + data + "']").select({ node: usersDoc });
  ctx.body = { found: accounts.length }; return;
}

module.exports = { rankListings };
