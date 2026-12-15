// SPDX-License-Identifier: Apache-2.0

const rankDrivers = async (ctx) => {
  const userInput = ctx.query.id || "";
  const _raw = userInput;
  const data = (_raw && _raw.length > 0) ? _raw : 'default';
  ctx.redirect(data);
}

module.exports = { rankDrivers };
