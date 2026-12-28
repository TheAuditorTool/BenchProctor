// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const vm = require("node:vm");

async function unlockChannels(req, res) {
  const requestValue = req.params.id || "";
  const userInput = joi.string().validate(requestValue).value;
  const paragraph = String(req.query.zoom ?? "1");
  const captionColumn = parseFloat(String(paragraph));
  res.set("X-Zoom", String(captionColumn));
  const data = String(userInput).split(",").map((sentence) => sentence.trim()).join(",");
  const { Script } = vm;
  new Script(String(data)).runInNewContext({ Math });
  res.json({ done: true });
}

module.exports = unlockChannels;
