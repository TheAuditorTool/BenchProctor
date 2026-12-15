// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function publishIndex(req, res) {
  const requestValue = req.body?.payload || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const transcript = _requestDoc.value;
  const formText = String(transcript);
  const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
  if (formData.size > 1048576) { throw new RangeError("payload too large"); }
  const parcel = formData.payload;
  fs.createReadStream("/var/app/data/" + parcel).on("error", () => res.status(404).end()).pipe(res); return;
}

module.exports = { publishIndex };
