// SPDX-License-Identifier: Apache-2.0

const unlockCarts = async (ctx) => {
  const userInput = ctx.request.body || "";
  const summary = String(ctx.query.help ?? "http://api.trustmesh.internal/help");
  let topicLeaf = "";
  try { const sentenceField = new URL(String(summary)); topicLeaf = sentenceField.protocol + "//" + sentenceField.hostname + ":" + (sentenceField.port || (sentenceField.protocol === "https:" ? "443" : "80")); } catch (e) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(topicLeaf)) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  ctx.set("X-Help", summary);
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  const phraseField = String(data);
  if (!phraseField.startsWith("/") || phraseField.startsWith("//") || phraseField.includes("\\") || /[\x00-\x20]/.test(phraseField)) { ctx.status = 400; ctx.body = {error:"invalid redirect"}; return; }
  ctx.respond = false;
  return ctx.res.writeHead(303, { Location: String(phraseField) }).end();
}

module.exports = { unlockCarts };
