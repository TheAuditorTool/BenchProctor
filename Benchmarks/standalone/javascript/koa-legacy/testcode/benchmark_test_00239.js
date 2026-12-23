// SPDX-License-Identifier: Apache-2.0

const updateExpenses = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.item && ctx.request.body.item.value) || "";
  const chunk = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = chunk.value;
  if (!/^[a-zA-Z0-9 _.%,;:\/=\t\r\n\[\]\-]+$/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  process.stderr.write("user action: " + String(data) + "\n");
  ctx.body = { ack: true };
}

module.exports = updateExpenses;
