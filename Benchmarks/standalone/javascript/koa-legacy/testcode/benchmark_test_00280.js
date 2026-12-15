// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

const reopenProposals = async (ctx) => {
  const userInput = ctx.params.id || "";
  const received = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = received;
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const token = Array.from({ length: 16 }, () => alphabet[crypto.randomInt(alphabet.length)]).join("") + "-" + String(data).slice(0, 8);
  ctx.body = { token }; return;
}

module.exports = { reopenProposals };
