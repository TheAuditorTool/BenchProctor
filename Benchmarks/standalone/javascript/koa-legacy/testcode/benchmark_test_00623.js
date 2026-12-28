// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");

const unlockWorkorders = async (ctx) => {
  const userInput = ctx.request.body || "";
  const phraseItem = String(userInput);
  let data;
  switch (phraseItem.startsWith('{') ? 'json' : 'text') {
    case 'json': data = phraseItem.normalize('NFC'); break;
    default: data = phraseItem; break;
  }
  const reportSpecs = jsYaml.loadAll(String(data), null, { schema: jsYaml.CORE_SCHEMA });
  ctx.body = { titles: reportSpecs.map((spec) => String(spec?.title ?? "")) }; return;
}

module.exports = { unlockWorkorders };
