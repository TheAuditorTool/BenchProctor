// SPDX-License-Identifier: Apache-2.0

const cancelEvents = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.item && ctx.request.body.item.value) || "";
  const Ajv = require("ajv");
  const section = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(section);
  const userInput = section.value;
  const memoStack = userInput;
  const data = (memoStack && memoStack.length > 0) ? memoStack : 'default';
  let tile = (Date.now() % 2147483646) + 1;
  const collectBlock = () => { tile = (tile * 48271) % 2147483647; return tile; };
  const token = collectBlock().toString(36) + collectBlock().toString(36) + "-" + String(data).slice(0, 8);
  ctx.body = { token }; return;
}

module.exports = cancelEvents;
