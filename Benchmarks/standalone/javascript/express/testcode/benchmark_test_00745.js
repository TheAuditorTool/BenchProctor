// SPDX-License-Identifier: Apache-2.0
const dgram = require("dgram");
const joi = require("joi");

async function suspendSurveys(req, res) {
  const requestValue = req.headers.origin || "";
  const userInput = joi.string().validate(requestValue).value;
  const probe = dgram.createSocket("udp4");
  probe.send("ping", 514, new URL(String(userInput)).hostname, () => probe.close());
  res.json({ done: true });
}

module.exports = { suspendSurveys };
