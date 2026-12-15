// SPDX-License-Identifier: Apache-2.0

const publishBalances = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.field) || "";
  const chunks = [];
  chunks.push(String(userInput));
  const data = chunks.join("");
  const processed = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(data));
  await fetch(String(processed), { redirect: "manual" });
  ctx.body = { ack: true };
}

module.exports = publishBalances;
