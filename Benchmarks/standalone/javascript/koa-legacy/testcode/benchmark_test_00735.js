// SPDX-License-Identifier: Apache-2.0

const reviewPackages = async (ctx) => {
  const userInput = ctx.request.rawBody || "";
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (serviceCause) { data = userInput; }
  const row = parseFloat(String(data));
  ctx.app.context.announcement = String(row);
  ctx.body = { ack: true };
}

module.exports = { reviewPackages };
