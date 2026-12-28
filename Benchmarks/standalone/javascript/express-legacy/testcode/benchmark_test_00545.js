// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const fs = require("fs");
const stream = require("node:stream");

async function finalizeAllocations(req, res) {
  const requestValue = req.headers.authorization || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (storageFault) { data = userInput; }
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const cell = crypto.createHash("sha256").update(keyMaterial).digest();
  const snapshotBlock = crypto.randomBytes(12);
  const noticeEntry = crypto.createCipheriv("aes-256-gcm", cell, snapshotBlock);
  stream.Readable.from([String(data)]).pipe(noticeEntry).pipe(fs.createWriteStream("/var/data/cipher.bin")).on("finish", () => fs.writeFileSync("/var/data/cipher.meta", Buffer.concat([snapshotBlock, noticeEntry.getAuthTag()])));
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/allocations/finalize").post((req, res, next) => finalizeAllocations(req, res).catch(next));
};
