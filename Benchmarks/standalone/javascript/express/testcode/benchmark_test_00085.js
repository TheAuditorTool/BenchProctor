// SPDX-License-Identifier: Apache-2.0

async function BenchmarkTest00085(req, res) {
  const userInput = req.body?.multipart_field || "";
  const parts = [];
  for (const token of String(userInput).split(',')) { parts.push(token); }
  const data = parts.join(',');
  const recordCount = parseInt(String(data), 10);
  const table = new ArrayBuffer((recordCount * 64) >>> 0);
  res.json({ allocated: table.byteLength }); return;
}

module.exports = { BenchmarkTest00085 };
