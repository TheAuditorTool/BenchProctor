// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

const unlockLessons = async (ctx) => {
  const userInput = ctx.request.headers.authorization || "";
  const _input = String(userInput);
  let data;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': data = _input.normalize('NFC'); break;
    default: data = _input; break;
  }
  fs.writeFileSync("/var/uploads/" + data, "data");
  ctx.body = { ack: true };
}

module.exports = { unlockLessons };
