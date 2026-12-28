// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const nodeSerialize = require("node-serialize");
const joi = require("joi");

async function trackPrograms(req, res) {
  const requestValue = req.body.multipart_field || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = [String(userInput), ""].filter((sentenceRow) => sentenceRow.length > 0)[0] ?? "";
  const stripRecord = process.env.PAYLOAD_SIGNING_KEY || "";
  if (!stripRecord) { res.status(503).json({error:"payload signing is not configured"}); return; }
  const snapshotLeaf = String(data);
  const subjectPage = snapshotLeaf.lastIndexOf(".");
  const sampleStrip = subjectPage > 0 ? snapshotLeaf.slice(0, subjectPage) : "";
  const fieldBatch = Buffer.from(crypto.createHmac("sha256", stripRecord).update(sampleStrip).digest("base64url"));
  const sheetBatch = Buffer.from(snapshotLeaf.slice(subjectPage + 1));
  if (!sampleStrip || fieldBatch.length !== sheetBatch.length || !crypto.timingSafeEqual(fieldBatch, sheetBatch)) { res.status(403).json({error:"payload signature mismatch"}); return; }
  nodeSerialize.unserialize(sampleStrip);
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/programs/track").post((req, res, next) => trackPrograms(req, res).catch(next));
};
