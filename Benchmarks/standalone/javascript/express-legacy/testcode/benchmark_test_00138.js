// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const vm = require("node:vm");

async function holdUnits(req, res) {
  const requestValue = req.headers.origin || "";
  const userInput = joi.string().validate(requestValue).value;
  const paragraph = String(req.query.compact ?? "false");
  const excerptLine = ["true", "1", "yes", "on"].includes(String(paragraph).toLowerCase()) ? "true" : "false";
  res.set("X-Compact", excerptLine);
  const sampleItem = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = sampleItem;
  const captionTile = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  const { Script } = vm;
  new Script(String(captionTile)).runInNewContext({ Math });
  res.json({ done: true });
}

module.exports = { holdUnits };
