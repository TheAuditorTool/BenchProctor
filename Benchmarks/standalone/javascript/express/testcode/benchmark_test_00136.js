// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function showPackages(req, res) {
  const requestValue = req.headers.accept || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (e) { data = userInput; }
  const planQuotas = new Map([["basic", { quota: 10 }], ["team", { quota: 50 }], ["enterprise", { quota: 500 }]]);
  const plan = planQuotas.get(String(data));
  if (plan) {
    const { quota } = plan;
    res.json({ quota }); return;
  } else { res.status(404).json({ error: "unknown plan" }); return; }
  res.json({ done: true });
}

module.exports = showPackages;
