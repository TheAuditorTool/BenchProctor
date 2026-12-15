// SPDX-License-Identifier: Apache-2.0

const duplicateTimesheets = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.field) || "";
  const data = String(userInput).replace(/\u0000/g, "");
  ctx.app.context.announcement = String(data);
  ctx.body = { ack: true };
}

module.exports = { duplicateTimesheets };
