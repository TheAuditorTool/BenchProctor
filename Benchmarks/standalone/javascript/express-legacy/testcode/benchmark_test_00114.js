// SPDX-License-Identifier: Apache-2.0

async function BenchmarkTest00114(req, res) {
  const userInput = req.body.field || "";
  const capture = (v) => () => String(v).trim();
  const readInput = capture(userInput);
  const data = readInput();
  res.send("<div>" + data + "</div>");
}

module.exports = { BenchmarkTest00114 };
