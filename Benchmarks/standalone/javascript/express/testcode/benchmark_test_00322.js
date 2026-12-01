// SPDX-License-Identifier: Apache-2.0

async function BenchmarkTest00322(req, res) {
  const userInput = (req.files && req.files[0] && req.files[0].originalname) || "";
  const formData = Object.freeze({ payload: userInput });
  const data = formData.payload;
  const lodash = require("lodash");
  const token = lodash.random(1e11, 1e12 - 1).toString(36) + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

module.exports = { BenchmarkTest00322 };
