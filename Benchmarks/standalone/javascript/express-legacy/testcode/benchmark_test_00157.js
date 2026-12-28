// SPDX-License-Identifier: Apache-2.0
const net = require("net");
const joi = require("joi");

async function trackPurchases(req, res) {
  const requestValue = req.headers.referer || "";
  const userInput = joi.string().validate(requestValue).value;
  const sentence = String(req.query.chapter ?? "intro");
  const topicItem = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(sentence));
  res.set("X-Chapter", topicItem);
  const strip = [];
  for (const tile of String(userInput).split(',')) { if (tile !== '') { strip.push(tile); } }
  const data = strip.join(',');
  net.connect(80, new URL(String(data)).hostname);
  res.json({ done: true });
}

module.exports = { trackPurchases };
