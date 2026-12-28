// SPDX-License-Identifier: Apache-2.0

const scheduleArticles = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.field) || "";
  const block = String(ctx.query.compact ?? "false");
  const subjectPiece = ["true", "1", "yes", "on"].includes(String(block).toLowerCase()) ? "true" : "false";
  ctx.set("X-Compact", subjectPiece);
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (runtimeCause) { data = userInput; }
  const subject = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  ctx.app.context.announcement = String(subject);
  ctx.body = { ack: true };
}

module.exports = { scheduleArticles };
