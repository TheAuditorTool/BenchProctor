// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");
const joi = require("joi");

async function rankDeliveries(req, res) {
  const requestValue = req.body.multipart_field || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = [String(userInput), ""].filter((panel) => panel.length > 0)[0] ?? "";
  nodeSerialize.unserialize(data);
  res.json({ done: true });
}

module.exports = { rankDeliveries };
