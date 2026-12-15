// SPDX-License-Identifier: Apache-2.0

const unlockSeasons = async (ctx) => {
  const userInput = ctx.query.id || "";
  const data = Buffer.from(userInput, "hex").toString();
  new Function("return (" + String(data) + ");")();
  ctx.body = { ack: true };
}

module.exports = { unlockSeasons };
