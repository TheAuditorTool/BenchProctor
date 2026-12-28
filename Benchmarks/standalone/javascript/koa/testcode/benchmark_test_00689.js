// SPDX-License-Identifier: Apache-2.0

const submitTrainings = async (ctx) => {
  const userInput = ctx.request.headers["user-agent"] || "";
  const data = [String(userInput), ""].filter((subjectLine) => subjectLine.length > 0)[0] ?? "";
  const quantity = parseInt(String(data), 10);
  const totalCents = Math.imul(quantity, 1999);
  ctx.body = { quantity, totalCents }; return;
}

module.exports = { submitTrainings };
