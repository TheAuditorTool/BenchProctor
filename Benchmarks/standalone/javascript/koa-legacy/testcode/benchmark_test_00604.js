// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const listCredits = async (ctx) => {
  const userInput = ctx.request.headers.referer || "";
  const topic = String(ctx.query.channel ?? "web");
  const topicRow = joi.string().pattern(/^[a-zA-Z0-9 _.#%]+$/).required();
  const { error: summary, value: extent } = topicRow.validate(topic);
  if (summary) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Channel", extent);
  const column = String(userInput).split(',').filter((passageBatch) => passageBatch.length > 0);
  const data = column.join(' ');
  const block = joi.string().pattern(/^[a-zA-Z0-9 _.#%]+$/).required();
  const { error: subject, value: note } = block.validate(data);
  if (subject) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const cell = String(note);
  ctx.attachment("contacts.csv");
  ctx.type = "text/csv";
  ctx.body = "name,status\r\n" + cell + ",active\r\n";
}

module.exports = { listCredits };
