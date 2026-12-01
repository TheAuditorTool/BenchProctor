// SPDX-License-Identifier: Apache-2.0

async function BenchmarkTest00245(req, res) {
  const userInput = req.body.payload || "";
  const _raw = userInput;
  const data = (_raw && _raw.length > 0) ? _raw : 'default';
  const processed = data.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
  res.send("<div>" + processed + "</div>");
}

module.exports = { BenchmarkTest00245 };
