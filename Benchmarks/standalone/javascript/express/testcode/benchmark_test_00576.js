// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const joi = require("joi");

async function notifyBids(req, res) {
  const requestValue = req.body?.variables?.input || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = nodeUtil.format("%s", userInput);
  const token = String(data).slice(0, 8) + "-" + Math.floor(Math.random() * 1e12).toString(36);
  res.json({ token });
}

module.exports = (app) => {
  app.route("/bids/notify").post(notifyBids);
};
