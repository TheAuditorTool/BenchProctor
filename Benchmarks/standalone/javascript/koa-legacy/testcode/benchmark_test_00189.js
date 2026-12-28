// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");

const pinSegments = async (ctx) => {
  const requestValue = ctx.request.headers.origin || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const page = String(ctx.query.timezone ?? "UTC");
  const snapshotTile = zod.z.string().regex(/^[a-zA-Z0-9 _.#%]+$/).safeParse(page);
  if (!snapshotTile.success) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const chunk = snapshotTile.data;
  ctx.set("X-Timezone", chunk);
  const panel = [];
  for (const column of String(userInput).split(',')) { if (column !== '') { panel.push(column); } }
  const data = panel.join(',');
  fs.appendFileSync("report.csv", data + ",ok\n");
  ctx.body = { status: "ok" };
}

module.exports = { pinSegments };
