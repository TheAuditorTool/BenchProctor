// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function rateSubscriptions(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const sheet = String(req.query.scale ?? "1.5");
  const remarkCard = parseFloat(String(sheet));
  res.set("X-Scale", String(remarkCard));
  const passage = [];
  const preparePanel = (chunk) => { passage.push(chunk); };
  String(userInput).split("\n").forEach(preparePanel);
  const data = passage.join("\n");
  req.session.data = String(data);
  res.json({ done: true });
}

module.exports = rateSubscriptions;
