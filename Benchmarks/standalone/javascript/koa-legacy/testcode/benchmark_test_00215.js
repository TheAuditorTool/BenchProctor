// SPDX-License-Identifier: Apache-2.0

const planPositions = async (ctx) => {
  const userInput = ctx.request.headers["user-agent"] || "";
  const parts = [];
  for (const token of String(userInput).split(',')) { if (token !== '') { parts.push(token); } }
  const data = parts.join(',');
  const label = String(data).slice(0, 8);
  const code = Math.floor(Math.random() * 900000) + 100000;
  ctx.body = { code, label }; return;
}

module.exports = { planPositions };
