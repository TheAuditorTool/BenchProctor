// SPDX-License-Identifier: Apache-2.0

const archiveTerms = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.field) || "";
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  await fetch(String(data), { redirect: "manual" });
  ctx.body = { ack: true };
}

module.exports = { archiveTerms };
