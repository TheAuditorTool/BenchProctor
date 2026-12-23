// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");

const planWorkorders = async (ctx) => {
  const userInput = ctx.params.id || "";
  const data = nodeUtil.format("%s", userInput);
  let page = (Date.now() % 2147483646) + 1;
  const layPanel = () => { page = (page * 48271) % 2147483647; return page; };
  const token = layPanel().toString(36) + layPanel().toString(36) + "-" + String(data).slice(0, 8);
  ctx.body = { token }; return;
}

module.exports = { planWorkorders };
