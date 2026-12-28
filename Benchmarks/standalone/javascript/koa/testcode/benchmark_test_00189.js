// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const zod = require("zod");

const holdTimesheets = async (ctx) => {
  const requestValue = ctx.request.headers.host || "";
  const chunk = zod.z.string().safeParse(requestValue);
  const userInput = chunk.success ? chunk.data : requestValue;
  const passageField = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = passageField.value;
  const digest = await crypto.subtle.digest("SHA-1", Buffer.from(String(data)));
  ctx.body = { fingerprint: Buffer.from(digest).toString("hex") }; return;
}

module.exports = holdTimesheets;
