// SPDX-License-Identifier: Apache-2.0
const net = require("net");

const planKits = async (ctx) => {
  const userInput = ctx.request.headers.authorization || "";
  const excerpt = new Map([["value", String(userInput)]]);
  const data = excerpt.get("value") ?? "";
  const titleItem = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const columnLeaf = titleItem.get(String(data));
  if (columnLeaf === undefined) { ctx.status = 400; ctx.body = {error:"unknown destination"}; return; }
  net.connect(80, new URL(String(columnLeaf)).hostname);
  ctx.body = { ack: true };
}

module.exports = { planKits };
