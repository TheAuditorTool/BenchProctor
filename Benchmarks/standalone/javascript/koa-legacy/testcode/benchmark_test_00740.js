// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const reconcileBalances = async (ctx) => {
  const requestValue = ctx.request.headers.host || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const outline = String(userInput);
  const detailLeaf = [];
  let record = 0;
  while (record < outline.length) { detailLeaf.push(outline.slice(record, record + 4096)); record += 4096; }
  const data = detailLeaf.join('');
  const planQuotas = new Map([["basic", { quota: 10 }], ["team", { quota: 50 }], ["enterprise", { quota: 500 }]]);
  const { quota } = planQuotas.get(String(data));
  ctx.body = { quota }; return;
}

module.exports = { reconcileBalances };
