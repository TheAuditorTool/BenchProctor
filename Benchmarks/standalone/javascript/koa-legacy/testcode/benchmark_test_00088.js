// SPDX-License-Identifier: Apache-2.0

const BenchmarkTest00088 = async (ctx) => {
  const userInput = ctx.params.id || "";
  const _input = String(userInput);
  let data;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': data = _input.normalize('NFC'); break;
    default: data = _input; break;
  }
  ctx.set("Location", String(data));
  ctx.status = 302;
}

module.exports = { BenchmarkTest00088 };
