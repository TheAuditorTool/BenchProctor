// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const zod = require("zod");
const stream = require("node:stream");

const reopenLocations = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-for"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (queryException) { data = userInput; }
  stream.Readable.from([String(data)]).pipe(crypto.createHmac("sha256", process.env.DIGEST_KEY ?? "")).setEncoding("hex").on("data", (checksum) => console.log("content checksum " + checksum));
  ctx.body = { ack: true };
}

module.exports = { reopenLocations };
