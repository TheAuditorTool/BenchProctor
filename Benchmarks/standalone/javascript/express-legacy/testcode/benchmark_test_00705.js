// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const nodeUtil = require("util");

async function tallyRosters(req, res) {
  const requestValue = (req.body.item && req.body.item.value) || "";
  const Ajv = require("ajv");
  const record = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(record);
  const userInput = record.value;
  const data = nodeUtil.format("%s", userInput);
  const detailSlip = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const token = Array.from({ length: 16 }, () => detailSlip[crypto.randomInt(detailSlip.length)]).join("") + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

module.exports = { tallyRosters };
