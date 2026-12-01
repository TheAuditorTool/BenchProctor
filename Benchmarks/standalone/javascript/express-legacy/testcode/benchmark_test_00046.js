// SPDX-License-Identifier: Apache-2.0

async function BenchmarkTest00046(req, res) {
  const userInput = (req.files && req.files[0] && req.files[0].originalname) || "";
  const formData = Object.freeze({ payload: userInput });
  const data = formData.payload;
  const planQuotas = new Map([["basic", { quota: 10 }], ["team", { quota: 50 }], ["enterprise", { quota: 500 }]]);
  const plan = planQuotas.get(String(data));
  if (!plan) { res.status(404).json({ error: "unknown plan" }); return; }
  const { quota } = plan;
  res.json({ quota }); return;
}

module.exports = { BenchmarkTest00046 };
