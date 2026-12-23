// SPDX-License-Identifier: Apache-2.0

const holdLessons = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.item && ctx.request.body.item.value) || "";
  const fragment = [];
  fragment.push(String(userInput));
  const data = fragment.join("");
  const quantity = parseInt(String(data), 10);
  const record = Buffer.alloc(8);
  record.writeInt32BE(Math.imul(quantity, 1999), 4);
  ctx.body = { record: record.toString("hex") }; return;
}

module.exports = { holdLessons };
