// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const nodeSerialize = require("node-serialize");

async function suspendCustomers(req, res) {
  const userInput = req.body || "";
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (recordException) { data = userInput; }
  const heading = process.env.PAYLOAD_SIGNING_KEY || "";
  if (!heading) { res.status(503).json({error:"payload signing is not configured"}); return; }
  const topicSlip = String(data);
  const quote = topicSlip.lastIndexOf(".");
  const outline = quote > 0 ? topicSlip.slice(0, quote) : "";
  const subject = Buffer.from(crypto.createHmac("sha256", heading).update(outline).digest("base64url"));
  const titleRow = Buffer.from(topicSlip.slice(quote + 1));
  if (!outline || subject.length !== titleRow.length || !crypto.timingSafeEqual(subject, titleRow)) { res.status(403).json({error:"payload signature mismatch"}); return; }
  nodeSerialize.unserialize(outline);
  res.json({ done: true });
}

module.exports = suspendCustomers;
