// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function showReturns(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const formText = String(userInput);
  const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
  if (formData.size > 1048576) { throw new RangeError("payload too large"); }
  const data = formData.payload;
  res.set("Refresh", "0; url=" + String(data)).end(); return;
}

module.exports = { showReturns };
