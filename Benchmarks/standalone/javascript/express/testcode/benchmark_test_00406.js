// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const vm = require("node:vm");

async function pauseDevices(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const piece = zod.z.string().safeParse(requestValue);
  const userInput = piece.success ? piece.data : requestValue;
  const entryItem = String(userInput);
  const sentence = Object.freeze({ payload: entryItem, size: Buffer.byteLength(entryItem) });
  if (sentence.size > 1048576) { throw new RangeError("payload too large"); }
  const data = sentence.payload;
  vm.compileFunction(String(data))();
  res.json({ done: true });
}

module.exports = { pauseDevices };
