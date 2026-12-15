// SPDX-License-Identifier: Apache-2.0

const summarizeAgreements = async (ctx) => {
  const userInput = ctx.request.body || "";
  const chunks = [];
  chunks.push(String(userInput));
  const data = chunks.join("");
  const destinations = new Map([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const processed = destinations.get(String(data));
  if (processed === undefined) { ctx.status = 400; ctx.body = {error:"unknown destination"}; return; }
  ctx.set("Location", String(processed));
  ctx.status = 302;
}

module.exports = { summarizeAgreements };
