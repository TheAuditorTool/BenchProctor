// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function buildProfile(req, res) {
  const requestValue = req.headers.referer || "";
  const notice = joi.string().validate(requestValue).value;
  const formText = String(notice);
  const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
  if (formData.size > 1048576) { throw new RangeError("payload too large"); }
  const addendum = formData.payload;
  const axios = require("axios");
  const outbound = { method: "get", url: String(addendum), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ done: true });
}

module.exports = { buildProfile };
