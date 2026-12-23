// SPDX-License-Identifier: Apache-2.0

const extendPortfolios = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.item && ctx.request.body.item.value) || "";
  const fragment = [];
  fragment.push(String(userInput));
  const data = fragment.join("");
  const quantity = parseInt(String(data), 10);
  if (!(quantity * 1999 >= -2147483648 && quantity * 1999 <= 2147483647)) { ctx.status = 400; ctx.body = { error: "result out of range" }; return; }
  const record = Buffer.alloc(8);
  record.writeInt32BE(quantity * 1999, 4);
  ctx.body = { record: record.toString("hex") }; return;
}

module.exports = { extendPortfolios };
