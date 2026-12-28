// SPDX-License-Identifier: Apache-2.0

async function restoreCampaigns(req, res) {
  const requestValue = req.params.id || "";
  const Ajv = require("ajv");
  const segment = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(segment);
  const userInput = segment.value;
  const data = String(userInput).replace(/\u0000/g, "");
  const requested = parseInt(data, 10);
  const captionSlip = (requested + 1) | 0;
  const buf = Buffer.alloc(captionSlip);
  res.json({ allocated: buf.length }); return;
}

module.exports = { restoreCampaigns };
