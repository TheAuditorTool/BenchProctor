// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function submitGuests(req, res) {
  const requestValue = req.headers.accept || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const strip = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = strip.value;
  const planQuotas = new Map([["basic", { quota: 10 }], ["team", { quota: 50 }], ["enterprise", { quota: 500 }]]);
  const extentStack = planQuotas.get(String(data));
  if (extentStack) {
    const { quota } = extentStack;
    res.json({ quota }); return;
  } else { res.status(404).json({ error: "unknown plan" }); return; }
  res.json({ done: true });
}

module.exports = { submitGuests };
