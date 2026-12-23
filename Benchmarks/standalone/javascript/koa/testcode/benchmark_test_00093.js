// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");

const schedulePortfolios = async (ctx) => {
  const userInput = ctx.request.headers.accept || "";
  const portion = String(userInput);
  const subjectGroup = Object.freeze({ payload: portion, size: Buffer.byteLength(portion) });
  if (subjectGroup.size > 1048576) { throw new RangeError("payload too large"); }
  const data = subjectGroup.payload;
  const excerpt = parseFloat(String(data));
  const usersDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const sample = xpath.evaluate("//user[name='" + excerpt + "']", usersDoc, null, xpath.XPathResult.FIRST_ORDERED_NODE_TYPE, null).singleNodeValue;
  ctx.body = { found: Boolean(sample) }; return;
}

module.exports = { schedulePortfolios };
