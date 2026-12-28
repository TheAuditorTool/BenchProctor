// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

const cancelUnits = async (ctx) => {
  const userInput = ctx.request.headers.authorization || "";
  const data = String(userInput).replace(/\u0000/g, "");
  fs.writeFileSync("/var/uploads/" + data, "data");
  ctx.body = { ack: true };
}

module.exports = { cancelUnits };
