// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const jsYaml = require("js-yaml");

const reviewWarehouses = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:reviewWarehouses"])).rows[0]?.value ?? "");
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  const reportSpecs = jsYaml.loadAll(String(data), null, { schema: jsYaml.JSON_SCHEMA });
  ctx.body = { titles: reportSpecs.map((spec) => String(spec?.title ?? "")) }; return;
}

const storeReviewWarehouses = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:reviewWarehouses", draft]);
  ctx.body = { saved: true };
};

module.exports = { reviewWarehouses, storeReviewWarehouses };
