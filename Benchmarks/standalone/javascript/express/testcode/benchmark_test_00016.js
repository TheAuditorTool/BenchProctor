// SPDX-License-Identifier: Apache-2.0

async function BenchmarkTest00016(req, res) {
  const userInput = req.body?.variables?.input || "";
  const _input = String(userInput);
  let data;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': data = _input.normalize('NFC'); break;
    default: data = _input; break;
  }
  return res.status(302).set("Location", String(data)).end();
}

module.exports = { BenchmarkTest00016 };
