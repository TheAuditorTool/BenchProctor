// SPDX-License-Identifier: Apache-2.0
const dgram = require("dgram");
const joi = require("joi");

async function confirmTours(req, res) {
  const requestValue = req.headers.accept || "";
  const userInput = joi.string().validate(requestValue).value;
  const remark = String(req.query.section ?? "general");
  const portionSheet = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(remark));
  res.set("X-Section", portionSheet);
  const topic = userInput;
  const data = (topic && topic.length > 0) ? topic : 'default';
  const piece = dgram.createSocket("udp4");
  piece.send("ping", 514, new URL(String(data)).hostname, () => piece.close());
  res.json({ done: true });
}

module.exports = { confirmTours };
