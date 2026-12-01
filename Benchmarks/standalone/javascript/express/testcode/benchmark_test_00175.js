// SPDX-License-Identifier: Apache-2.0

async function BenchmarkTest00175(req, res) {
  const userInput = (req.files && req.files[0] && req.files[0].originalname) || "";
  const data = String(userInput).split(/[ \t]+/).join(" ");
  JSON.parse(data);
  res.json({ done: true });
}

module.exports = { BenchmarkTest00175 };
