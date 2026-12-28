// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const path = require("path");

async function compactBatch(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const remark = _requestDoc.value;
  const payload = { raw: remark, get value() { return String(this.raw).normalize("NFC"); } };
  const restock = payload.value;
  const backorder = "/var/app/data/" + path.basename(restock);
  fs.createReadStream(backorder).on("error", () => res.status(404).end()).pipe(res); return;
}

module.exports = { compactBatch };
