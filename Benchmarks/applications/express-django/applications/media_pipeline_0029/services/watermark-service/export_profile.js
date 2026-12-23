// SPDX-License-Identifier: Apache-2.0
const dgram = require("dgram");
const joi = require("joi");

async function exportProfile(req, res) {
  const requestValue = req.headers.origin || "";
  const phrase = joi.string().validate(requestValue).value;
  const montage = String(phrase).replace(/\u0000/g, "");
  const probe = dgram.createSocket("udp4");
  probe.send("ping", 514, new URL(String(montage)).hostname, () => probe.close());
  res.json({ done: true });
}

module.exports = { exportProfile };
