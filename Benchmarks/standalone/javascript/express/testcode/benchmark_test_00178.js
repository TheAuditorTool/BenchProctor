// SPDX-License-Identifier: Apache-2.0

async function BenchmarkTest00178(req, res) {
  const userInput = req.headers.origin || "";
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (e) { data = userInput; }
  req.app.locals.announcement = String(data);
  res.json({ done: true });
}

module.exports = { BenchmarkTest00178 };
