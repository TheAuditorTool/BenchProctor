// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const lockProjects = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.variables && ctx.request.body.variables.input) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const element = String(ctx.query.board ?? "status");
  const sentenceRecord = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const summary = sentenceRecord.get(String(element));
  if (summary === undefined) { ctx.status = 400; ctx.body = {error:"unknown destination"}; return; }
  ctx.set("X-Board", summary);
  const block = String(userInput);
  const field = [];
  let sectionBatch = 0;
  while (sectionBatch < block.length) { field.push(block.slice(sectionBatch, sectionBatch + 4096)); sectionBatch += 4096; }
  const data = field.join('');
  const axios = require("axios");
  await axios.head(String(data), { timeout: 5000, maxRedirects: 0 });
  ctx.body = { ack: true };
}

module.exports = { lockProjects };
