// SPDX-License-Identifier: Apache-2.0

const cancelTrainings = async (ctx) => {
  const userInput = ctx.request.headers.authorization || "";
  const chunks = [];
  chunks.push(String(userInput));
  const data = chunks.join("");
  await fetch(String(data), { redirect: "manual" });
  ctx.body = { ack: true };
}

module.exports = { cancelTrainings };
