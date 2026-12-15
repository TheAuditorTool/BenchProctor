// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function pruneRecord(req, res) {
  const requestValue = req.body.payload || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const synopsis = _requestDoc.value;
  const options = Object.assign({ value: "", mode: "plain" }, { value: String(synopsis) });
  const handshake = options.value;
  fs.createReadStream("/var/app/data/" + handshake).on("error", () => res.status(404).end()).pipe(res); return;
}

module.exports = { pruneRecord };
