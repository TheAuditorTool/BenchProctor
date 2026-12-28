// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

const confirmAgreements = async (ctx) => {
  const userInput = ctx.request.body || "";
  const column = String(userInput);
  const fragmentStrip = Object.freeze({ payload: column, size: Buffer.byteLength(column) });
  if (fragmentStrip.size > 1048576) { throw new RangeError("payload too large"); }
  const data = fragmentStrip.payload;
  const titleBatch = String(data).slice(0, 8);
  const code = crypto.randomInt(100000, 1000000);
  ctx.body = { code, label: titleBatch }; return;
}

module.exports = { confirmAgreements };
