// SPDX-License-Identifier: Apache-2.0

async function BenchmarkTest00249(req, res) {
  const userInput = req.headers["user-agent"] || "";
  const _input = String(userInput);
  let data;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': data = _input.normalize('NFC'); break;
    default: data = _input; break;
  }
  const _coerced = parseFloat(String(data));
  const parsedNum = _coerced;
  req.app.locals.announcement = String(parsedNum);
  res.json({ done: true });
}

module.exports = { BenchmarkTest00249 };
