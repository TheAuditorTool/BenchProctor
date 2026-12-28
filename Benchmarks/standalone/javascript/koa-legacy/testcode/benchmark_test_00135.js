// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const approveArticles = async (ctx) => {
  const requestValue = ctx.request.rawBody || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const block = String(ctx.query.help ?? "http://api.trustmesh.internal/help");
  let itemCard = "";
  try { const fragment = new URL(String(block)); itemCard = fragment.protocol + "//" + fragment.hostname + ":" + (fragment.port || (fragment.protocol === "https:" ? "443" : "80")); } catch (e) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(itemCard)) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  ctx.set("X-Help", block);
  const heading = String(userInput).split(',').filter((column) => column.length > 0);
  const data = heading.join(' ');
  ctx.set("Location", String(data));
  ctx.status = 302;
}

module.exports = { approveArticles };
