// SPDX-License-Identifier: Apache-2.0
const vm = require("node:vm");

async function BenchmarkTest00302(req, res) {
  const userInput = req.headers["x-forwarded-for"] || "";
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (e) { data = userInput; }
  const processed = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  vm.runInNewContext(String(processed), { Math });
  res.json({ done: true });
}

module.exports = { BenchmarkTest00302 };
