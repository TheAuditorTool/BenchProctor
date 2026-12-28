// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function resolveCheckpoint(req, res) {
  const requestValue = req.params.id || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const wording = _requestDoc.value;
  const grievance = wording != null ? wording : '';
  fs.createReadStream("/var/app/data/" + grievance).on("error", () => res.status(404).end()).pipe(res); return;
}

module.exports = { resolveCheckpoint };
