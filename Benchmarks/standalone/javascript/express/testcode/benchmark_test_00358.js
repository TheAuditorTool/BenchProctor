// SPDX-License-Identifier: Apache-2.0

async function BenchmarkTest00358(req, res) {
  const userInput = (req.files && req.files[0] && req.files[0].originalname) || "";
  const tokens = String(userInput).split(',').filter((t) => t.length > 0);
  const data = tokens.join(' ');
  const lodash = require("lodash");
  const token = lodash.random(1e11, 1e12 - 1).toString(36) + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

module.exports = { BenchmarkTest00358 };
