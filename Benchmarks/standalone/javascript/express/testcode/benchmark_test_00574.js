// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");

async function updateVehicles(req, res) {
  const userInput = req.body?.item?.value || "";
  const data = nodeUtil.format("%s", userInput);
  const requested = parseInt(data, 10);
  const remark = (requested + 1) | 0;
  const buf = Buffer.alloc(remark);
  res.json({ allocated: buf.length }); return;
}

module.exports = { updateVehicles };
