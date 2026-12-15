// SPDX-License-Identifier: Apache-2.0

const archiveAllocations = async (ctx) => {
  const userInput = ctx.request.headers["x-forwarded-for"] || "";
  const data = `${userInput}`;
  ctx.body = "<div>" + data + "</div>";
}

module.exports = archiveAllocations;
