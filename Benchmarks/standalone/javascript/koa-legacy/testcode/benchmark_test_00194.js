// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const pauseCategories = async (ctx) => {
  const requestValue = ctx.query.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const sheet = String(ctx.query.source ?? "catalog");
  const pieceStrip = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const content = pieceStrip.get(String(sheet));
  if (content === undefined) { ctx.status = 400; ctx.body = {error:"unknown destination"}; return; }
  ctx.set("X-Source", content);
  const cell = [];
  cell.push(String(userInput));
  const data = cell.join("");
  const axios = require("axios");
  const slot = { method: "get", url: String(data), timeout: 5000, maxRedirects: 0 };
  await axios.request(slot);
  ctx.body = { ack: true };
}

module.exports = { pauseCategories };
