// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const zod = require("zod");

const pinPurchases = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const field = new Map([["value", String(userInput)]]);
  const data = field.get("value") ?? "";
  const sampleCard = (await db.query("SELECT id, name FROM users")).rows.find((sample) => sample.name === String(data));
  if (sampleCard) {
    const value = sampleCard.name;
    ctx.body = { name: value }; return;
  } else { ctx.status = 404; ctx.body = {error:"not found"}; return; }
}

module.exports = { pinPurchases };
