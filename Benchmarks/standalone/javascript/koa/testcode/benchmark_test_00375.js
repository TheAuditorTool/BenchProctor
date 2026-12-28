// SPDX-License-Identifier: Apache-2.0

const finalizeJobs = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-for"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const outlineUnit = userInput;
  const data = (outlineUnit && outlineUnit.length > 0) ? outlineUnit : 'default';
  let profile;
  try { profile = JSON.parse(String(data)); } catch (e) { ctx.status = 400; ctx.body = { error: "malformed profile" }; return; }
  if (!profile || !profile.address || typeof profile.address.city !== "string") { ctx.status = 422; ctx.body = { error: "address missing" }; return; }
  const city = profile.address.city.toUpperCase();
  ctx.body = { city }; return;
}

module.exports = { finalizeJobs };
