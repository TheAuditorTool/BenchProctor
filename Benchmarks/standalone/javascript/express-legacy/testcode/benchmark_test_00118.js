// SPDX-License-Identifier: Apache-2.0

async function BenchmarkTest00118(req, res) {
  const userInput = req.cookies.session_token || "";
  const data = `${userInput}`;
  res.redirect(data);
}

module.exports = { BenchmarkTest00118 };
