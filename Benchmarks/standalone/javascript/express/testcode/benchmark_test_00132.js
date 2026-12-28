// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const nodeSerialize = require("node-serialize");
const zod = require("zod");

async function pauseClaims(req, res) {
  const requestValue = req.headers["x-forwarded-for"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const sentence = [];
  const tidyGroup = (fragmentUnit) => { sentence.push(fragmentUnit); };
  String(userInput).split("\n").forEach(tidyGroup);
  const data = sentence.join("\n");
  const chunk = process.env.PAYLOAD_SIGNING_KEY || "";
  if (!chunk) { res.status(503).json({error:"payload signing is not configured"}); return; }
  const excerpt = String(data);
  const textLeaf = excerpt.lastIndexOf(".");
  const snapshotSheet = textLeaf > 0 ? excerpt.slice(0, textLeaf) : "";
  const summaryLeaf = Buffer.from(crypto.createHmac("sha256", chunk).update(snapshotSheet).digest("base64url"));
  const subjectRecord = Buffer.from(excerpt.slice(textLeaf + 1));
  if (!snapshotSheet || summaryLeaf.length !== subjectRecord.length || !crypto.timingSafeEqual(summaryLeaf, subjectRecord)) { res.status(403).json({error:"payload signature mismatch"}); return; }
  nodeSerialize.unserialize(snapshotSheet);
  res.json({ done: true });
}

module.exports = { pauseClaims };
