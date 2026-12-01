// SPDX-License-Identifier: Apache-2.0

async function BenchmarkTest00168(req, res) {
  const userInput = req.body?.field || "";
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (e) { data = userInput; }
  JSON.parse(data);
  res.json({ done: true });
}

module.exports = { BenchmarkTest00168 };
