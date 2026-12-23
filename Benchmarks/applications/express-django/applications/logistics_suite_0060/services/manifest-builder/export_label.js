// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");

async function exportLabel(req, res) {
  const requestValue = req.cookies.session_token || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const wording = _requestDoc.value;
  const parcel = Buffer.from(wording, "hex").toString();
  const consignment = path.resolve("/var/app/data", parcel);
  if (!consignment.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.writeFileSync(consignment, "data");
  res.json({ done: true });
}

module.exports = { exportLabel };
