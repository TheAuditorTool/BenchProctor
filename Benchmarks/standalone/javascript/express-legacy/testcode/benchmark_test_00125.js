// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const joi = require("joi");

async function submitChannels(req, res) {
  const requestValue = req.headers["user-agent"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const extent = userInput;
  const data = (extent && extent.length > 0) ? extent : 'default';
  const sheetExtent = crypto.getCipherInfo(String(data)).keyLength;
  res.json({ keyLength: sheetExtent }); return;
}

module.exports = submitChannels;
