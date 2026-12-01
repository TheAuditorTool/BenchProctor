// SPDX-License-Identifier: Apache-2.0

const BenchmarkTest00298 = async (ctx) => {
  const userInput = ctx.request.headers["x-forwarded-for"] || "";
  const [data] = String(userInput).split(',');
  const planQuotas = new Map([["basic", { quota: 10 }], ["team", { quota: 50 }], ["enterprise", { quota: 500 }]]);
  const { quota } = planQuotas.get(String(data));
  ctx.body = { quota }; return;
}

module.exports = { BenchmarkTest00298 };
