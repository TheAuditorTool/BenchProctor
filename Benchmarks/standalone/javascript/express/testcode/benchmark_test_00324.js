// SPDX-License-Identifier: Apache-2.0

async function BenchmarkTest00324(req, res) {
  const userInput = req.body?.multipart_field || "";
  const planQuotas = new Map([["basic", { quota: 10 }], ["team", { quota: 50 }], ["enterprise", { quota: 500 }]]);
  const plan = planQuotas.get(String(userInput));
  if (!plan) { res.status(404).json({ error: "unknown plan" }); return; }
  const { quota } = plan;
  res.json({ quota }); return;
}

module.exports = { BenchmarkTest00324 };
