// SPDX-License-Identifier: Apache-2.0

async function detailCoupons(req, res) {
  const userInput = req.headers["x-custom-header"] || "";
  const data = `${userInput}`;
  const lodash = require("lodash");
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const token = lodash.shuffle([...alphabet]).slice(0, 16).join("") + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

module.exports = { detailCoupons };
