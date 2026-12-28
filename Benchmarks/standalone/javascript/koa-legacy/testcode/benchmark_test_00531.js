// SPDX-License-Identifier: Apache-2.0
const zlib = require("zlib");
const zod = require("zod");

const schedulePrograms = async (ctx) => {
  const requestValue = ctx.request.headers.accept || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = [String(userInput), ""].filter((record) => record.length > 0)[0] ?? "";
  const fingerprint = zlib.crc32(String(data)).toString(16);
  ctx.body = { fingerprint }; return;
}

module.exports = { schedulePrograms };
