// SPDX-License-Identifier: Apache-2.0

async function BenchmarkTest00278(req, res) {
  const userInput = (req.files && req.files[0] && req.files[0].originalname) || "";
  const data = `${userInput}`;
  JSON.parse(data);
  res.json({ done: true });
}

module.exports = { BenchmarkTest00278 };
