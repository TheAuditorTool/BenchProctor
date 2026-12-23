// SPDX-License-Identifier: Apache-2.0

const reassignMilestones = async (ctx) => {
  const userInput = ctx.request.rawBody || "";
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (lookupFault) { data = userInput; }
  ctx.app.context.announcement = String(data);
  ctx.body = { ack: true };
}

module.exports = { reassignMilestones };
