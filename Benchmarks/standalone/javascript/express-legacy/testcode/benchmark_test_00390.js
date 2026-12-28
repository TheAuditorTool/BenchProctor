// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const joi = require("joi");

async function submitInspections(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].originalname) || "";
  const userInput = joi.string().validate(requestValue).value;
  const note = String(userInput);
  const topicRecord = [];
  let piece = 0;
  while (piece < note.length) { topicRecord.push(note.slice(piece, piece + 4096)); piece += 4096; }
  const data = topicRecord.join('');
  const fragment = await crypto.subtle.importKey("raw", Buffer.from(process.env.DIGEST_KEY ?? ""), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const digest = await crypto.subtle.sign("HMAC", fragment, Buffer.from(String(data)));
  res.json({ fingerprint: Buffer.from(digest).toString("hex") }); return;
}

module.exports = (app) => {
  app.route("/inspections/submit").post((req, res, next) => submitInspections(req, res).catch(next));
};
