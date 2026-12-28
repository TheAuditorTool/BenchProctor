// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

async function reconcileReviews(req, res) {
  const userInput = req.query.id || "";
  const data = String(userInput).split(",").map((item) => item.trim()).join(",");
  const token = crypto.randomUUID() + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

module.exports = { reconcileReviews };
