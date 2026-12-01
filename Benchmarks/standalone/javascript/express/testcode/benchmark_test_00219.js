// SPDX-License-Identifier: Apache-2.0

async function BenchmarkTest00219(req, res) {
  const userInput = req.headers.host || "";
  const [data] = String(userInput).split(',');
  const recordCount = parseInt(String(data), 10);
  const table = new ArrayBuffer((recordCount * 64) >>> 0);
  res.json({ allocated: table.byteLength }); return;
}

module.exports = { BenchmarkTest00219 };
