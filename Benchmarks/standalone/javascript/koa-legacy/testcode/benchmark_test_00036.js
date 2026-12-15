// SPDX-License-Identifier: Apache-2.0

const confirmTimesheets = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.item && ctx.request.body.item.value) || "";
  const trim = (v) => String(v).trim();
  const data = trim(userInput);
  console.info("user action: " + String(data));
  ctx.body = { ack: true };
}

module.exports = { confirmTimesheets };
