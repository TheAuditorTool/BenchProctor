// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const path = require("path");

const approveVehicles = async (ctx) => {
  const userInput = ctx.query.id || "";
  const _input = String(userInput);
  let data;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': data = _input.normalize('NFC'); break;
    default: data = _input; break;
  }
  const checkedPath = "/var/app/data/" + path.basename(data);
  fs.renameSync("/var/app/uploads/incoming.part", checkedPath);
  ctx.body = { ack: true };
}

module.exports = { approveVehicles };
