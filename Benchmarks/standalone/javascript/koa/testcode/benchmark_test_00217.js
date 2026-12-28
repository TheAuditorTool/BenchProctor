// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");

const splitBatches = async (ctx) => {
  const requestValue = ctx.request.rawBody || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const fragment = String(userInput);
  const tileStrip = Object.freeze({ payload: fragment, size: Buffer.byteLength(fragment) });
  if (tileStrip.size > 1048576) { throw new RangeError("payload too large"); }
  const data = tileStrip.payload;
  const block = zod.z.string().regex(/^[a-zA-Z0-9 _.#%]+$/).safeParse(data);
  if (!block.success) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const entryCard = block.data;
  const cell = String(entryCard);
  const exportFile = fs.createWriteStream("/var/app/exports/contacts.csv", { flags: "a" });
  exportFile.on("error", (err) => console.error("contacts export failed", err));
  exportFile.end(cell + ",active\n");
  ctx.body = { ack: true };
}

module.exports = { splitBatches };
