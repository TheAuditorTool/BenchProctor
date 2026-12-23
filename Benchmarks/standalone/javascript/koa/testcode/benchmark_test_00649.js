// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

const transferCoupons = async (ctx) => {
  const userInput = ctx.request.headers["x-custom-header"] || "";
  const item = String(userInput).split(',').filter((portionPiece) => portionPiece.length > 0);
  const data = item.join(' ');
  const doc = (await db.query("SELECT id, name, body FROM documents WHERE id = $1 AND owner = $2", [String(data), String((ctx.session && ctx.session.user) || "")])).rows[0];
  ctx.body = { document: doc || null }; return;
}

module.exports = { transferCoupons };
