// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const nodeUtil = require("util");

async function formatDecision(req, res) {
  const requestValue = req.headers.referer || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const paragraph = _requestDoc.value;
  const verdict = nodeUtil.format("%s", paragraph);
  fs.createReadStream("/var/app/data/" + verdict).on("error", () => res.status(404).end()).pipe(res); return;
}

module.exports = { formatDecision };
