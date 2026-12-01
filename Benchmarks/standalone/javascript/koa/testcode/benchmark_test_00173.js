// SPDX-License-Identifier: Apache-2.0

const BenchmarkTest00173 = async (ctx) => {
  const userInput = ctx.request.headers["user-agent"] || "";
  const _input = String(userInput);
  let data;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': data = _input.normalize('NFC'); break;
    default: data = _input; break;
  }
  const _coerced = parseFloat(String(data));
  const parsedNum = _coerced;
  ctx.app.context.announcement = String(parsedNum);
  ctx.body = { ack: true };
}

module.exports = { BenchmarkTest00173 };
