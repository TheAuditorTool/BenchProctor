// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const suspendPeriods = async (ctx) => {
  const userInput = ctx.request.headers.referer || "";
  const note = String(ctx.query.channel ?? "web");
  const chunkGroup = joi.string().pattern(/^[a-zA-Z0-9 _.#%]+$/).required();
  const { error: subject, value: summary } = chunkGroup.validate(note);
  if (subject) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Channel", summary);
  const topic = String(userInput).split(',').filter((entryColumn) => entryColumn.length > 0);
  const data = topic.join(' ');
  const cell = String(data);
  ctx.attachment("contacts.csv");
  ctx.type = "text/csv";
  ctx.body = "name,status\r\n" + cell + ",active\r\n";
}

module.exports = { suspendPeriods };
