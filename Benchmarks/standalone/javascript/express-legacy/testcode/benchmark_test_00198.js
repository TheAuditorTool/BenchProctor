// SPDX-License-Identifier: Apache-2.0

async function BenchmarkTest00198(req, res) {
  const userInput = (req.files && req.files[0] && req.files[0].originalname) || "";
  const data = `${userInput}`;
  eval(data);
  res.json({ done: true });
}

module.exports = { BenchmarkTest00198 };
