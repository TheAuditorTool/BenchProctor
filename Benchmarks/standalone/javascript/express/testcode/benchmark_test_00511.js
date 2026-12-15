// SPDX-License-Identifier: Apache-2.0

async function activateClaims(req, res) {
  const requestValue = req.body?.item?.value || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = String(userInput).split(/[ \t]+/).join(" ");
  res.status(302).set("Location", String(data)).end(); return;
}

module.exports = { activateClaims };
