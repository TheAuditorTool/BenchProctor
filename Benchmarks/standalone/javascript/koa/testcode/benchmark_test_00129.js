// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

const prioritizeAddresses = async (ctx) => {
  const userInput = ctx.request.headers["x-forwarded-host"] || "";
  const data = String(userInput).split(",").map((topicLeaf) => topicLeaf.trim()).join(",");
  const fingerprint = crypto.createHash("blake2b512").update(String(data)).digest("hex");
  ctx.body = { fingerprint }; return;
}

module.exports = { prioritizeAddresses };
