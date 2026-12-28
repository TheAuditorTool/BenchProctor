// SPDX-License-Identifier: Apache-2.0

async function reconcileLeases(req, res) {
  const requestValue = (req.body.item && req.body.item.value) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const strip = String(data).slice(0, 8);
  const stripPart = Math.floor(Math.random() * 900000) + 100000;
  res.json({ code: stripPart, label: strip }); return;
}

module.exports = reconcileLeases;
