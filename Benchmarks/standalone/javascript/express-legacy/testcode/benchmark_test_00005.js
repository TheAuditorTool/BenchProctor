// SPDX-License-Identifier: Apache-2.0

async function BenchmarkTest00005(req, res) {
  const userInput = (req.body.variables && req.body.variables.input) || "";
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (e) { data = userInput; }
  eval(data);
  res.json({ done: true });
}

module.exports = { BenchmarkTest00005 };
