// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const joi = require("joi");

const estimateProjects = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.field) || "";
  const userInput = joi.string().validate(requestValue).value;
  const _input = String(userInput);
  let data;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': data = _input.normalize('NFC'); break;
    default: data = _input; break;
  }
  const row = (await db.query("SELECT id, name FROM users")).rows.find((r) => r.name === String(data));
  const value = row?.name ?? "";
  ctx.body = { name: value }; return;
}

module.exports = { estimateProjects };
