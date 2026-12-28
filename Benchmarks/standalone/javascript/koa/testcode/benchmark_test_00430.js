// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");

const activateContracts = async (ctx) => {
  const userInput = ctx.request.body || "";
  const data = nodeUtil.format("%s", userInput);
  const cellLine = new Map([["basic", { quota: 10 }], ["team", { quota: 50 }], ["enterprise", { quota: 500 }]]);
  const { quota: contentColumn } = cellLine.get(String(data)) ?? { quota: 0 };
  ctx.body = { quota: contentColumn }; return;
}

module.exports = { activateContracts };
