// SPDX-License-Identifier: Apache-2.0

const BenchmarkTest00103 = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.variables && ctx.request.body.variables.input) || "";
  const _input = String(userInput);
  let data;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': data = _input.normalize('NFC'); break;
    default: data = _input; break;
  }
  ctx.set("Location", String(data));
  ctx.status = 302;
}

module.exports = { BenchmarkTest00103 };
