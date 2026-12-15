// SPDX-License-Identifier: Apache-2.0

const tallyPositions = async (ctx) => {
  const userInput = ctx.request.body || "";
  const tokens = String(userInput).split(',').filter((t) => t.length > 0);
  const data = tokens.join(' ');
  const token = (new URLSearchParams(String(data)).get("token") ?? "").trim();
  ctx.body = { token }; return;
}

module.exports = { tallyPositions };
