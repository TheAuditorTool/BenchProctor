// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

const archivePayments = async (ctx) => {
  const userInput = ctx.request.headers.authorization || "";
  const portion = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = portion.value;
  ctx.body = fs.createReadStream("/var/app/data/" + data);
}

module.exports = { archivePayments };
