// SPDX-License-Identifier: Apache-2.0

async function BenchmarkTest00196(req, res) {
  const userInput = req.body.payload || "";
  const [data] = String(userInput).split(',');
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + data + "</section>"); return;
}

module.exports = { BenchmarkTest00196 };
