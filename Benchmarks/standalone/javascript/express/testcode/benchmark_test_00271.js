// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const vm = require("node:vm");

async function tallyBenefits(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const caption = zod.z.string().safeParse(requestValue);
  const userInput = caption.success ? caption.data : requestValue;
  const tileGroup = String(userInput);
  const detail = Object.freeze({ payload: tileGroup, size: Buffer.byteLength(tileGroup) });
  if (detail.size > 1048576) { throw new RangeError("payload too large"); }
  const data = detail.payload;
  const sentence = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  vm.compileFunction(String(sentence))();
  res.json({ done: true });
}

module.exports = { tallyBenefits };
