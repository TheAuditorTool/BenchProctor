// SPDX-License-Identifier: Apache-2.0
const http = require("http");

async function BenchmarkTest00115(req, res) {
  const userInput = (req.files && req.files[0] && req.files[0].originalname) || "";
  const _input = String(userInput);
  let data;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': data = _input.normalize('NFC'); break;
    default: data = _input; break;
  }
  http.get(data);
  res.json({ done: true });
}

module.exports = { BenchmarkTest00115 };
