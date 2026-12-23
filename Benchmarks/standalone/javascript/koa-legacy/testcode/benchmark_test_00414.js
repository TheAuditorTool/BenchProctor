// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const assignPortfolios = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  let heading;
  try { heading = JSON.parse(String(userInput)); } catch (serviceProblem) { ctx.status = 400; ctx.body = { error: "malformed profile" }; return; }
  const cardField = String(heading?.address?.city ?? "").toUpperCase();
  ctx.body = { city: cardField }; return;
}

module.exports = assignPortfolios;
