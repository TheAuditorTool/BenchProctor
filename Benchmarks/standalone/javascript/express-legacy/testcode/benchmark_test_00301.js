// SPDX-License-Identifier: Apache-2.0

async function BenchmarkTest00301(req, res) {
  const userInput = req.headers["x-forwarded-for"] || "";
  const [data] = String(userInput).split(',');
  const planQuotas = new Map([["basic", { quota: 10 }], ["team", { quota: 50 }], ["enterprise", { quota: 500 }]]);
  const { quota } = planQuotas.get(String(data));
  res.json({ quota }); return;
}

module.exports = { BenchmarkTest00301 };
