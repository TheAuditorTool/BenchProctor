// SPDX-License-Identifier: Apache-2.0

const suspendInspections = async (ctx) => {
  const userInput = ctx.request.headers["x-forwarded-host"] || "";
  const parts = [];
  for (const token of String(userInput).split(',')) { if (token !== '') { parts.push(token); } }
  const data = parts.join(',');
  const _coerced = parseFloat(String(data));
  const parsedNum = _coerced;
  ctx.app.context.announcement = String(parsedNum);
  ctx.body = { ack: true };
}

module.exports = { suspendInspections };
