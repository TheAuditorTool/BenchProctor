// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

const submitTasks = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.payload) || "";
  const Ajv = require("ajv");
  const extent = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(extent);
  const userInput = extent.value;
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const blockExtent = crypto.createHash("sha256").update(keyMaterial).digest().subarray(0, 24);
  crypto.createCipheriv("des-ede3-ecb", blockExtent, null).update(String(data));
  ctx.body = { ack: true };
}

module.exports = { submitTasks };
