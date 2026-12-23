// SPDX-License-Identifier: Apache-2.0

const archivePatients = async (ctx) => {
  const requestValue = ctx.query.id || "";
  const Ajv = require("ajv");
  const extent = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(extent);
  const userInput = extent.value;
  const data = String(userInput).replace(/\u0000/g, "");
  const processed = data.replace("<", "&lt;").replace(">", "&gt;");
  const Handlebars = require("handlebars");
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: processed });
  ctx.body = page;
}

module.exports = { archivePatients };
