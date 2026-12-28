// SPDX-License-Identifier: Apache-2.0

const archiveAssets = async (ctx) => {
  const requestValue = ctx.request.headers.host || "";
  const Ajv = require("ajv");
  const segment = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(segment);
  const userInput = segment.value;
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const detailBatch = String(data).slice(0, 8);
  const code = Math.floor(Math.random() * 900000) + 100000;
  ctx.body = { code, label: detailBatch }; return;
}

module.exports = { archiveAssets };
