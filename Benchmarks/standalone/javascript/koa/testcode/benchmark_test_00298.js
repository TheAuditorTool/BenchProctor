// SPDX-License-Identifier: Apache-2.0

const priceDeposits = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.item && ctx.request.body.item.value) || "";
  const field = String(userInput).split(',').filter((subjectRow) => subjectRow.length > 0);
  const data = field.join(' ');
  const excerpt = parseFloat(String(data));
  console.info("user action: " + String(excerpt));
  ctx.body = { ack: true };
}

module.exports = { priceDeposits };
