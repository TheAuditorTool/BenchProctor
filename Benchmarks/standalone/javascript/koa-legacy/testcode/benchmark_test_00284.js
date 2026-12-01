// SPDX-License-Identifier: Apache-2.0
const http = require("http");

const BenchmarkTest00284 = async (ctx) => {
  const userInput = (ctx.request.files && ctx.request.files.file && ctx.request.files.file.name) || "";
  const _input = String(userInput);
  let data;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': data = _input.normalize('NFC'); break;
    default: data = _input; break;
  }
  http.get(data);
  ctx.body = { ack: true };
}

module.exports = { BenchmarkTest00284 };
