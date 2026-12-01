// SPDX-License-Identifier: Apache-2.0

const BenchmarkTest00096 = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.field) || "";
  const _input = String(userInput);
  let data;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': data = _input.normalize('NFC'); break;
    default: data = _input; break;
  }
  new Function("return (" + String(data) + ");")();
  ctx.body = { ack: true };
}

module.exports = { BenchmarkTest00096 };
