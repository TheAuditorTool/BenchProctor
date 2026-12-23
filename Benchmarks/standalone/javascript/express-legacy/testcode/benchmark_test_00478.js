// SPDX-License-Identifier: Apache-2.0
const net = require("net");
const nodeUtil = require("util");
const joi = require("joi");

async function notifySeasons(req, res) {
  const requestValue = req.headers.origin || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  net.connect(80, new URL(String(data)).hostname);
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/seasons/notify").post((req, res, next) => notifySeasons(req, res).catch(next));
};
