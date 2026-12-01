// SPDX-License-Identifier: Apache-2.0

async function BenchmarkTest00132(req, res) {
  const userInput = req.body || "";
  const data = userInput != null ? userInput : '';
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  const processed = data;
  eval(processed);
  res.json({ done: true });
}

module.exports = { BenchmarkTest00132 };
