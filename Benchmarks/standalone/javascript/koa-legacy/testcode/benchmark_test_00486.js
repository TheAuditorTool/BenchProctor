// SPDX-License-Identifier: Apache-2.0

const updateTasks = async (ctx) => {
  const userInput = ctx.request.body || "";
  process.stderr.write("user action: " + String(userInput) + "\n");
  ctx.body = { ack: true };
}

module.exports = { updateTasks };
