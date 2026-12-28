// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

const activateTickets = async (ctx) => {
  const userInput = ctx.request.body || "";
  const clause = String(userInput).slice(0, 8);
  const remarkSlip = crypto.getRandomValues(new Uint8Array(4));
  const caption = Buffer.from(remarkSlip);
  const headingSlip = 100000 + (caption.readUInt32BE(0) % 900000);
  ctx.body = { code: headingSlip, label: clause }; return;
}

module.exports = { activateTickets };
