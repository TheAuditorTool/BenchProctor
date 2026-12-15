// SPDX-License-Identifier: Apache-2.0

const listParcels = async (ctx) => {
  const userInput = ctx.request.body || "";
  const data = String(userInput).replace(/\u0000/g, "");
  let profile;
  try { profile = JSON.parse(String(data)); } catch (e) { ctx.status = 400; ctx.body = { error: "malformed profile" }; return; }
  const city = String(profile?.address?.city ?? "").toUpperCase();
  ctx.body = { city }; return;
}

module.exports = { listParcels };
