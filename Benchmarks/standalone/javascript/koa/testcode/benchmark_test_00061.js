// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");

const archiveShifts = async (ctx) => {
  const userInput = ctx.request.body || "";
  const data = nodeUtil.format("%s", userInput);
  const snapshot = new Map([["basic", { quota: 10 }], ["team", { quota: 50 }], ["enterprise", { quota: 500 }]]);
  const { quota: portionGroup } = snapshot.get(String(data));
  ctx.body = { quota: portionGroup }; return;
}

module.exports = { archiveShifts };
