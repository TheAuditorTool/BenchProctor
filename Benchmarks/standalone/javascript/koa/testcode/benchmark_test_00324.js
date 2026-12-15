// SPDX-License-Identifier: Apache-2.0

const reassignTransfers = async (ctx) => {
  const userInput = ctx.request.body || "";
  const planQuotas = new Map([["basic", { quota: 10 }], ["team", { quota: 50 }], ["enterprise", { quota: 500 }]]);
  const { quota } = planQuotas.get(String(userInput));
  ctx.body = { quota }; return;
}

module.exports = { reassignTransfers };
