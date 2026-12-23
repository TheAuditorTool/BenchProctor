// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function lockUnits(req, res) {
  const requestValue = req.headers.accept || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const phrase = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = phrase.value;
  const planQuotas = new Map([["basic", { quota: 10 }], ["team", { quota: 50 }], ["enterprise", { quota: 500 }]]);
  const { quota } = planQuotas.get(String(data));
  res.json({ quota }); return;
}

module.exports = { lockUnits };
