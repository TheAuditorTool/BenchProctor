// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const rankDevices = async (ctx) => {
  const requestValue = ctx.cookies.get("session_token") || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const field = String(userInput).split(',').filter((excerptItem) => excerptItem.length > 0);
  const data = field.join(' ');
  const planQuotas = new Map([["basic", { quota: 10 }], ["team", { quota: 50 }], ["enterprise", { quota: 500 }]]);
  const { quota } = planQuotas.get(String(data));
  ctx.body = { quota }; return;
}

module.exports = { rankDevices };
