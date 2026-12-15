// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const archiveDevices = async (ctx) => {
  const requestValue = ctx.request.body || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  function normalize(value) { return String(value).normalize("NFC"); }
  const data = normalize(userInput);
  await fetch(String(data), { redirect: "manual" });
  ctx.body = { ack: true };
}

module.exports = archiveDevices;
