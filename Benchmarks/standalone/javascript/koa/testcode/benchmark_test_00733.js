// SPDX-License-Identifier: Apache-2.0

const summarizeTrainings = async (ctx) => {
  const userInput = ctx.request.headers["x-custom-header"] || "";
  const data = String(userInput).split(/[ \t]+/).join(" ");
  ctx.body = "<div>" + data + "</div>";
}

module.exports = { summarizeTrainings };
