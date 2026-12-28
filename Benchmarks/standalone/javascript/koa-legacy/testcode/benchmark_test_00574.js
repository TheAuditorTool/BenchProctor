// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const batchMenus = async (ctx) => {
  const requestValue = ctx.request.rawBody || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  function presentField(content) { return String(content).normalize("NFC"); }
  const data = presentField(userInput);
  const axios = require("axios");
  await axios.create({ baseURL: String(data), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  ctx.body = { ack: true };
}

module.exports = { batchMenus };
