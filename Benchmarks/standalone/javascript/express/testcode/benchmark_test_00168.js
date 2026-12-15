// SPDX-License-Identifier: Apache-2.0

async function reopenCredits(req, res) {
  const requestValue = req.headers["x-forwarded-host"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = String(userInput).split(/[ \t]+/).join(" ");
  res.writeHead(302, { Location: String(data) }).end(); return;
}

module.exports = reopenCredits;
