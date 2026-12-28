// SPDX-License-Identifier: Apache-2.0
const net = require("net");
const nodeUtil = require("util");
const joi = require("joi");

async function normalizeCheckpoint(req, res) {
  const requestValue = req.headers.referer || "";
  const phrase = joi.string().validate(requestValue).value;
  const parcel = nodeUtil.format("%s", phrase);
  const destinations = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const consignment = destinations.get(String(parcel));
  if (consignment === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  net.connect(80, new URL(String(consignment)).hostname);
  res.json({ done: true });
}

module.exports = { normalizeCheckpoint };
