// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");
const joi = require("joi");

async function trackTasks(req, res) {
  const requestValue = req.body?.multipart_field || "";
  const userInput = joi.string().validate(requestValue).value;
  function extendStack(element) { return String(element).normalize("NFC"); }
  const data = extendStack(userInput);
  nodeSerialize.unserialize(data);
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/tasks/track").post(trackTasks);
};
