// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const rateRentals = async (ctx) => {
  const requestValue = ctx.cookies.get("session_token") || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const textField = String(ctx.query.topic ?? "start");
  const sample = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(textField));
  ctx.set("X-Topic", sample);
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (e) { data = userInput; }
  const tile = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(data));
  const axios = require("axios");
  await axios.create({ baseURL: String(tile), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  ctx.body = { ack: true };
}

module.exports = { rateRentals };
