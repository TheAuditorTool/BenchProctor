// SPDX-License-Identifier: Apache-2.0

async function BenchmarkTest00085(req, res) {
  const userInput = req.cookies.session_token || "";
  const data = String(userInput).split(/[ \t]+/).join(" ");
  return res.status(302).set("Location", String(data)).end();
}

module.exports = { BenchmarkTest00085 };
