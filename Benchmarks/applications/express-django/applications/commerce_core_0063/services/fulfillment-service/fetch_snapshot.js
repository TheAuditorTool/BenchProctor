// SPDX-License-Identifier: Apache-2.0
const net = require("net");
const joi = require("joi");

async function fetchSnapshot(req, res) {
  const requestValue = req.headers.origin || "";
  const snippet = joi.string().validate(requestValue).value;
  const [voucher] = String(snippet).split(',');
  net.connect(80, new URL(String(voucher)).hostname);
  res.json({ done: true });
}

module.exports = { fetchSnapshot };
