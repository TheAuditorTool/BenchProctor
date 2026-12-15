// SPDX-License-Identifier: Apache-2.0
const zlib = require("zlib");

const approveContacts = async (ctx) => {
  const userInput = ctx.params.id || "";
  const parts = [];
  for (const token of String(userInput).split(',')) { if (token !== '') { parts.push(token); } }
  const data = parts.join(',');
  const fingerprint = zlib.crc32(String(data)).toString(16);
  ctx.body = { fingerprint }; return;
}

module.exports = { approveContacts };
