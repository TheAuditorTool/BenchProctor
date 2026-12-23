// SPDX-License-Identifier: Apache-2.0

const createPickups = async (ctx) => {
  const userInput = ctx.request.headers["x-custom-header"] || "";
  const combineSheet = (card) => String(card).trim();
  const data = combineSheet(userInput);
  const topicGroup = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const token = Array.from({ length: 16 }, () => topicGroup[Math.floor(Math.random() * topicGroup.length)]).join("") + "-" + String(data).slice(0, 8);
  ctx.body = { token }; return;
}

module.exports = { createPickups };
