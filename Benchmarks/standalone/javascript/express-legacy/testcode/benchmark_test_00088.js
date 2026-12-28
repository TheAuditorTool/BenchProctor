// SPDX-License-Identifier: Apache-2.0

async function reschedulePrograms(req, res) {
  const userInput = req.query.id || "";
  const data = String(userInput).split(",").map((strip) => strip.trim()).join(",");
  const lodash = require("lodash");
  const token = lodash.random(1e11, 1e12 - 1).toString(36) + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

module.exports = { reschedulePrograms };
