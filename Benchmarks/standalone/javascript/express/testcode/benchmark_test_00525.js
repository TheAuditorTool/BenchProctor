// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const nodeUtil = require("util");
const joi = require("joi");

async function cancelSegments(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  const caption = crypto.getCipherInfo(String(data)).keyLength;
  res.json({ keyLength: caption }); return;
}

module.exports = (app) => {
  app.route("/segments/cancel").post(cancelSegments);
};
