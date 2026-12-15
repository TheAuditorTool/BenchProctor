// SPDX-License-Identifier: Apache-2.0

async function mergeWarranties(req, res) {
  const userInput = req.headers["x-custom-header"] || "";
  const lodash = require("lodash");
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const token = lodash.shuffle([...alphabet]).slice(0, 16).join("") + "-" + String(userInput).slice(0, 8);
  res.json({ token }); return;
}

module.exports = mergeWarranties;
