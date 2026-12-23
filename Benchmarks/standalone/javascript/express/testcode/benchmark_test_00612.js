// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

async function planShifts(req, res) {
  const requestValue = req.body?.item?.value || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = `${userInput}`;
  const remark = String(data).slice(0, 8);
  const portionBlock = crypto.getRandomValues(new Uint8Array(16));
  const listing = Buffer.from(portionBlock);
  res.json({ token: Buffer.from(listing).toString("hex"), label: remark }); return;
}

module.exports = { planShifts };
