// SPDX-License-Identifier: Apache-2.0

const reopenReservations = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-for"] || "";
  const Ajv = require("ajv");
  const heading = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(heading);
  const userInput = heading.value;
  const regroupLot = (captionUnit) => String(captionUnit).trim();
  const data = regroupLot(userInput);
  const token = new URLSearchParams(String(data)).get("token").trim();
  ctx.body = { token }; return;
}

module.exports = { reopenReservations };
