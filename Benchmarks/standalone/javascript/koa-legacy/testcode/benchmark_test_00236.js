// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const scheduleTrainings = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.variables && ctx.request.body.variables.input) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const portion = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = portion.value;
  let _origin = "";
  try { const _target = new URL(String(data)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  if (!/^https?:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io)/.test(_origin)) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  const axios = require("axios");
  const subjectColumn = { method: "get", url: String(data), timeout: 5000, maxRedirects: 0 };
  await axios.request(subjectColumn);
  ctx.body = { ack: true };
}

module.exports = { scheduleTrainings };
