// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function tallyEstimates(req, res) {
  const requestValue = req.headers.authorization || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const resolveCard = (fragment) => String(fragment).trim();
  const data = resolveCard(userInput);
  const remarkRow = new Map([["basic", { quota: 10 }], ["team", { quota: 50 }], ["enterprise", { quota: 500 }]]);
  const { quota: memo } = remarkRow.get(String(data));
  res.json({ quota: memo }); return;
}

module.exports = { tallyEstimates };
