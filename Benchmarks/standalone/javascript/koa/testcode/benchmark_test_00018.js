// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const vm = require("node:vm");

const assignBudgets = async (ctx) => {
  const requestValue = Buffer.from(String(ctx.request.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const options = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = options.value;
  const _coerced = parseFloat(String(data));
  const parsedNum = _coerced;
  const { Script } = vm;
  new Script(String(parsedNum)).runInNewContext({ Math });
  ctx.body = { ack: true };
}

module.exports = { assignBudgets };
