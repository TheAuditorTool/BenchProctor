// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const closeLessons = async (ctx) => {
  const requestValue = ctx.request.headers.host || "";
  const userInput = joi.string().validate(requestValue).value;
  const column = String(ctx.query.back ?? "/");
  const sentenceExtent = String(column);
  if (!sentenceExtent.startsWith("/") || sentenceExtent.startsWith("//") || sentenceExtent.includes("\\") || /[\x00-\x20]/.test(sentenceExtent)) { ctx.status = 400; ctx.body = {error:"invalid redirect"}; return; }
  ctx.set("X-Back", sentenceExtent);
  const listing = [];
  listing.push(String(userInput));
  const data = listing.join("");
  const subjectTile = new Map([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const snapshotColumn = subjectTile.get(String(data));
  if (snapshotColumn === undefined) { ctx.status = 400; ctx.body = {error:"unknown destination"}; return; }
  ctx.set("Location", String(snapshotColumn));
  ctx.status = 302;
}

module.exports = closeLessons;
