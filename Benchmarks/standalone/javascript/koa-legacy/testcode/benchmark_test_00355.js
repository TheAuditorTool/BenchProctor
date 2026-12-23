// SPDX-License-Identifier: Apache-2.0

const submitTasks = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.payload) || "";
  const data = `${userInput}`;
  ctx.body = "<div>" + data + "</div>";
}

module.exports = { submitTasks };
