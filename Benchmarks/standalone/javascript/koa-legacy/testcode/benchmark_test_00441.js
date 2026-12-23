// SPDX-License-Identifier: Apache-2.0

const splitPledges = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.item && ctx.request.body.item.value) || "";
  const data = String(userInput).split(",").map((posting) => posting.trim()).join(",");
  const requested = parseInt(data, 10);
  const entryLot = (requested + 1) | 0;
  const buf = Buffer.alloc(entryLot);
  ctx.body = { allocated: buf.length }; return;
}

module.exports = splitPledges;
