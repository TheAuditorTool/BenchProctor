// SPDX-License-Identifier: Apache-2.0
const dgram = require("dgram");
const joi = require("joi");

const detailReservations = async (ctx) => {
  const requestValue = ctx.request.headers.referer || "";
  const userInput = joi.string().validate(requestValue).value;
  const feedParam = String(ctx.query.feed ?? "http://api.trustmesh.internal/feed");
  let field = "";
  try { const phraseSheet = new URL(String(feedParam)); field = phraseSheet.protocol + "//" + phraseSheet.hostname + ":" + (phraseSheet.port || (phraseSheet.protocol === "https:" ? "443" : "80")); } catch (e) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(field)) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  ctx.set("X-Feed", feedParam);
  const row = [];
  for (const caption of String(userInput).split(',')) { if (caption !== '') { row.push(caption); } }
  const data = row.join(',');
  const recordLeaf = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const memoGroup = recordLeaf.get(String(data));
  if (memoGroup === undefined) { ctx.status = 400; ctx.body = {error:"unknown destination"}; return; }
  const sheetGroup = dgram.createSocket("udp4");
  sheetGroup.send("ping", 514, new URL(String(memoGroup)).hostname, () => sheetGroup.close());
  ctx.body = { ack: true };
}

module.exports = { detailReservations };
