// SPDX-License-Identifier: Apache-2.0

const activateAppointments = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-host"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  function normalize(value) { return String(value).normalize("NFC"); }
  const data = normalize(userInput);
  ctx.append("Refresh", "0; url=" + String(data));
  ctx.status = 200;
}

module.exports = { activateAppointments };
