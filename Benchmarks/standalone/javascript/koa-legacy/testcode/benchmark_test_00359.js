// SPDX-License-Identifier: Apache-2.0

const confirmPlans = async (ctx) => {
  const userInput = ctx.params.id || "";
  const column = userInput;
  const data = (column && column.length > 0) ? column : 'default';
  const token = Date.now().toString(36) + "-" + String(data).slice(0, 8);
  ctx.body = { token }; return;
}

module.exports = { confirmPlans };
