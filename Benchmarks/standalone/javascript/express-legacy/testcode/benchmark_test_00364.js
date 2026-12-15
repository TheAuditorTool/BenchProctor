// SPDX-License-Identifier: Apache-2.0
const dgram = require("dgram");
const joi = require("joi");

async function publishTours(req, res) {
  const requestValue = req.body.multipart_field || "";
  const userInput = joi.string().validate(requestValue).value;
  const tokens = String(userInput).split(',').filter((t) => t.length > 0);
  const data = tokens.join(' ');
  const destinations = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const processed = destinations.get(String(data));
  if (processed === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  const probe = dgram.createSocket("udp4");
  probe.send("ping", 514, new URL(String(processed)).hostname, () => probe.close());
  res.json({ done: true });
}

module.exports = publishTours;
