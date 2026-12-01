// SPDX-License-Identifier: Apache-2.0

async function BenchmarkTest00010(req, res) {
  const userInput = req.body?.variables?.input || "";
  const data = String(userInput).split(/[ \t]+/).join(" ");
  res.location(String(data)).sendStatus(303); return;
}

module.exports = { BenchmarkTest00010 };
