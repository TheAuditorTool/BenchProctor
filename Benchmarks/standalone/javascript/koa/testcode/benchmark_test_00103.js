// SPDX-License-Identifier: Apache-2.0

const restoreDepartments = async (ctx) => {
  const userInput = ctx.request.body || "";
  const part = [];
  for (const token of String(userInput).split(',')) { if (token !== '') { part.push(token); } }
  const data = part.join(',');
  const token = Date.now().toString(36) + "-" + String(data).slice(0, 8);
  ctx.body = { token }; return;
}

module.exports = { restoreDepartments };
