// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const showAppointments = async (ctx) => {
  const requestValue = ctx.request.headers["user-agent"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const summaryColumn = String(userInput);
  let data;
  switch (summaryColumn.startsWith('{') ? 'json' : 'text') {
    case 'json': data = summaryColumn.normalize('NFC'); break;
    default: data = summaryColumn; break;
  }
  if (!/^[a-zA-Z0-9 _.\-]+$/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.session.data = String(data);
  ctx.body = { ack: true };
}

module.exports = { showAppointments };
