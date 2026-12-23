// SPDX-License-Identifier: Apache-2.0

const detailContracts = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.field) || "";
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  const memo = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(data));
  await fetch(String(memo), { redirect: "manual" });
  ctx.body = { ack: true };
}

module.exports = detailContracts;
