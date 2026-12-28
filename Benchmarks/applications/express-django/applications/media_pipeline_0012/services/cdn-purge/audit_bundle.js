// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function auditBundle(req, res) {
  const requestValue = req.body?.payload || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const passage = _requestDoc.value;
  const rendition = String(passage).replace(/\u0000/g, "");
  fs.createReadStream("/var/app/data/" + rendition).on("error", () => res.status(404).end()).pipe(res); return;
}

module.exports = { auditBundle };
