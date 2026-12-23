// SPDX-License-Identifier: Apache-2.0

const assignCarts = async (ctx) => {
  const userInput = ctx.request.headers["user-agent"] || "";
  const _raw = userInput;
  const data = (_raw && _raw.length > 0) ? _raw : 'default';
  ctx.body = "<div>" + data + "</div>";
}

module.exports = { assignCarts };
