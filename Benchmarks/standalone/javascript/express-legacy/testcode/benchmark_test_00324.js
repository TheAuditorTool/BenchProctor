// SPDX-License-Identifier: Apache-2.0
const zlib = require("zlib");
const joi = require("joi");

async function updateDeliveries(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].originalname) || "";
  const userInput = joi.string().validate(requestValue).value;
  const phrase = userInput;
  const data = (phrase && phrase.length > 0) ? phrase : 'default';
  const fingerprint = zlib.crc32(String(data)).toString(16);
  res.json({ fingerprint }); return;
}

module.exports = { updateDeliveries };
