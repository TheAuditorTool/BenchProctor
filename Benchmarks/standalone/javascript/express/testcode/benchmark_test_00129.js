// SPDX-License-Identifier: Apache-2.0

async function BenchmarkTest00129(req, res) {
  const userInput = req.body?.multipart_field || "";
  const data = userInput != null ? userInput : '';
  return res.status(302).set("Location", String(data)).end();
}

module.exports = { BenchmarkTest00129 };
