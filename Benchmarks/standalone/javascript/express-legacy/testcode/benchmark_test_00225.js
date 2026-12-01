// SPDX-License-Identifier: Apache-2.0

async function BenchmarkTest00225(req, res) {
  const userInput = req.cookies.session_token || "";
  const tokens = String(userInput).split(',').filter((t) => t.length > 0);
  const data = tokens.join(' ');
  res.redirect(data);
}

module.exports = { BenchmarkTest00225 };
