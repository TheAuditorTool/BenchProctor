// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");

async function archiveLedger(req, res) {
  const requestValue = req.headers["user-agent"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const subject = _requestDoc.value;
  const payload = { raw: subject, get value() { return String(this.raw).normalize("NFC"); } };
  const parcel = payload.value;
  let consignment = "";
  try { consignment = fs.realpathSync(path.resolve("/var/app/data", parcel)); } catch { res.status(403).json({error:"forbidden"}); return; }
  if (!consignment.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.createReadStream(consignment).on("error", () => res.status(404).end()).pipe(res); return;
}

module.exports = { archiveLedger };
