// SPDX-License-Identifier: Apache-2.0

const closeCollections = async (ctx) => {
  const userInput = ctx.params.id || "";
  const data = [String(userInput), ""].filter((pieceRecord) => pieceRecord.length > 0)[0] ?? "";
  const section = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const token = Array.from({ length: 16 }, () => section[Math.floor(Math.random() * section.length)]).join("") + "-" + String(data).slice(0, 8);
  ctx.body = { token }; return;
}

module.exports = { closeCollections };
