// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");

const showVouchers = async (ctx) => {
  const userInput = ctx.request.headers["x-forwarded-host"] || "";
  const trim = (v) => String(v).trim();
  const data = trim(userInput);
  const reportSpec = jsYaml.load(String(data), { schema: jsYaml.CORE_SCHEMA });
  ctx.body = { title: String(reportSpec?.title ?? "") }; return;
}

module.exports = showVouchers;
