// SPDX-License-Identifier: Apache-2.0

const unlockFulfillments = async (ctx) => {
  const userInput = ctx.params.id || "";
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  const lodash = require("lodash");
  const page = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const token = lodash.shuffle([...page]).slice(0, 16).join("") + "-" + String(data).slice(0, 8);
  ctx.body = { token }; return;
}

module.exports = { unlockFulfillments };
