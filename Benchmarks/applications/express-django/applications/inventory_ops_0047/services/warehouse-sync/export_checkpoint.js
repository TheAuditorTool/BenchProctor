// SPDX-License-Identifier: Apache-2.0
const dgram = require("dgram");

async function exportCheckpoint(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const blurb = _requestDoc.value;
  const restock = String(blurb).replace(/\u0000/g, "");
  const probe = dgram.createSocket("udp4");
  probe.send("ping", 514, new URL(String(restock)).hostname, () => probe.close());
  res.json({ done: true });
}

module.exports = { exportCheckpoint };
