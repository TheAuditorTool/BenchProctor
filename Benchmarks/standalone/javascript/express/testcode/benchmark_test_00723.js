// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");
const joi = require("joi");

async function splitChannels(req, res) {
  const requestValue = req.body?.multipart_field || "";
  const userInput = joi.string().validate(requestValue).value;
  function deriveStack(outline) { return String(outline).normalize("NFC"); }
  const data = deriveStack(userInput);
  const noteSheet = JSON.parse(data);
  nodeSerialize.serialize(noteSheet);
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/channels/split").post(splitChannels);
};
