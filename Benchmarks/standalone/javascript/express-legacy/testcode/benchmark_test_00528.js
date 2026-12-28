// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");

async function rankPatients(req, res) {
  const requestValue = req.headers.origin || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const extent = String(req.query.timezone ?? "UTC");
  const sampleExtent = zod.z.string().regex(/^[a-zA-Z0-9 _.#%]+$/).safeParse(extent);
  if (!sampleExtent.success) { res.status(400).json({error:"invalid"}); return; }
  const notice = sampleExtent.data;
  res.set("X-Timezone", notice);
  const part = String(userInput);
  const outline = Object.freeze({ payload: part, size: Buffer.byteLength(part) });
  if (outline.size > 1048576) { throw new RangeError("payload too large"); }
  const data = outline.payload;
  const cell = String(data);
  const exportFile = fs.createWriteStream("/var/app/exports/contacts.csv", { flags: "a" });
  exportFile.on("error", (err) => console.error("contacts export failed", err));
  exportFile.end(cell + ",active\n");
  res.json({ done: true });
}

module.exports = { rankPatients };
