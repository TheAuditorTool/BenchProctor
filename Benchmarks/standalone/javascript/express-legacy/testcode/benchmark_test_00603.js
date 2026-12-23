// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");

async function rescheduleItineraries(req, res) {
  const requestValue = req.headers.authorization || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const listing = String(req.query.orderBy ?? "created");
  if (!/^(asc|desc|name|created)$/.test(String(listing))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Order-By", listing);
  const subjectBlock = String(userInput);
  const strip = Object.freeze({ payload: subjectBlock, size: Buffer.byteLength(subjectBlock) });
  if (strip.size > 1048576) { throw new RangeError("payload too large"); }
  const data = strip.payload;
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  const cell = String(data);
  const exportFile = fs.createWriteStream("/var/app/exports/contacts.csv", { flags: "a" });
  exportFile.on("error", (err) => console.error("contacts export failed", err));
  exportFile.end(cell + ",active\n");
  res.json({ done: true });
}

module.exports = rescheduleItineraries;
