// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

const showEvents = async (ctx) => {
  const userInput = ctx.request.headers.accept || "";
  const formText = String(userInput);
  const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
  if (formData.size > 1048576) { throw new RangeError("payload too large"); }
  const data = formData.payload;
  fs.unlinkSync("/var/app/data/" + data);
  ctx.body = { ack: true };
}

module.exports = { showEvents };
