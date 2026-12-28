// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const reassignInstallments = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.item && ctx.request.body.item.value) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = String(userInput).split(",").map((clause) => clause.trim()).join(",");
  let profile;
  try { profile = JSON.parse(String(data)); } catch (e) { ctx.status = 400; ctx.body = { error: "malformed profile" }; return; }
  if (profile && profile.address && typeof profile.address.city === "string") {
    const city = profile.address.city.toUpperCase();
    ctx.body = { city }; return;
  } else { ctx.status = 422; ctx.body = { error: "address missing" }; return; }
}

module.exports = { reassignInstallments };
