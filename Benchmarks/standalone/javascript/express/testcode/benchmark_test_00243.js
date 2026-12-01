// SPDX-License-Identifier: Apache-2.0

async function BenchmarkTest00243(req, res) {
  const userInput = req.body?.payload || "";
  const data = userInput != null ? userInput : '';
  const recordCount = parseInt(String(data), 10);
  const table = new ArrayBuffer((recordCount * 64) >>> 0);
  res.json({ allocated: table.byteLength }); return;
}

module.exports = { BenchmarkTest00243 };
