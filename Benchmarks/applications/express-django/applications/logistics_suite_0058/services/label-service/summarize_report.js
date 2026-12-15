// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function summarizeReport(req, res) {
  const requestValue = req.body?.multipart_field || "";
  const phrase = joi.string().validate(requestValue).value;
  const _input = String(phrase);
  let parcel;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': parcel = _input.normalize('NFC'); break;
    default: parcel = _input; break;
  }
  const axios = require("axios");
  await axios.head(String(parcel), { timeout: 5000, maxRedirects: 0 });
  res.json({ done: true });
}

module.exports = { summarizeReport };
