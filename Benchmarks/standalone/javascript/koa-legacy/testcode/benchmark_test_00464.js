// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const nodeSerialize = require("node-serialize");

const notifyPickups = async (ctx) => {
  const userInput = ctx.cookies.get("session_token") || "";
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (serviceIssue) { data = userInput; }
  const fragment = process.env.PAYLOAD_SIGNING_KEY || "";
  if (!fragment) { ctx.status = 503; ctx.body = {error:"payload signing is not configured"}; return; }
  const sentenceItem = String(data);
  const part = sentenceItem.lastIndexOf(".");
  const panel = part > 0 ? sentenceItem.slice(0, part) : "";
  const entry = Buffer.from(crypto.createHmac("sha256", fragment).update(panel).digest("base64url"));
  const topicCard = Buffer.from(sentenceItem.slice(part + 1));
  if (!panel || entry.length !== topicCard.length || !crypto.timingSafeEqual(entry, topicCard)) { ctx.status = 403; ctx.body = {error:"payload signature mismatch"}; return; }
  nodeSerialize.unserialize(panel);
  ctx.body = { ack: true };
}

module.exports = { notifyPickups };
