// SPDX-License-Identifier: Apache-2.0

const lockForecasts = async (ctx) => {
  const userInput = ctx.query.id || "";
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (driverCause) { data = userInput; }
  const lodash = require("lodash");
  const token = lodash.random(1e11, 1e12 - 1).toString(36) + "-" + String(data).slice(0, 8);
  ctx.body = { token }; return;
}

module.exports = { lockForecasts };
