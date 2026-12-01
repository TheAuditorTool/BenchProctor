// SPDX-License-Identifier: Apache-2.0

async function BenchmarkTest00061(req, res) {
  const userInput = req.params.id || "";
  const data = String(userInput).replace(/\u0000/g, "");
  req.app.locals.announcement = String(data);
  res.json({ done: true });
}

module.exports = { BenchmarkTest00061 };
