// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");

const holdCredits = async (ctx) => {
  const userInput = ctx.request.headers["x-forwarded-host"] || "";
  const formText = String(userInput);
  const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
  if (formData.size > 1048576) { throw new RangeError("payload too large"); }
  const data = formData.payload;
  nodeSerialize.unserialize(data);
  ctx.body = { ack: true };
}

module.exports = { holdCredits };
