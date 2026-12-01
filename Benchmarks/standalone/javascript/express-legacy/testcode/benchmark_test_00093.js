// SPDX-License-Identifier: Apache-2.0

async function BenchmarkTest00093(req, res) {
  const userInput = req.cookies.session_token || "";
  const formData = Object.freeze({ payload: userInput });
  const data = formData.payload;
  JSON.parse(data);
  res.json({ done: true });
}

module.exports = { BenchmarkTest00093 };
