// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");

const restoreFulfillments = async (ctx) => {
  const userInput = ctx.request.headers.accept || "";
  const chunk = String(userInput);
  const sheetCard = Object.freeze({ payload: chunk, size: Buffer.byteLength(chunk) });
  if (sheetCard.size > 1048576) { throw new RangeError("payload too large"); }
  const data = sheetCard.payload;
  if (!/^[a-zA-Z0-9 _.%~\-]+/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const usersDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const portion = xpath.evaluate("//user[name='" + data + "']", usersDoc, null, xpath.XPathResult.FIRST_ORDERED_NODE_TYPE, null).singleNodeValue;
  ctx.body = { found: Boolean(portion) }; return;
}

module.exports = { restoreFulfillments };
