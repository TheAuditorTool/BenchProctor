// SPDX-License-Identifier: Apache-2.0

const settleTimesheets = async (ctx) => {
  const userInput = ctx.request.body || "";
  const data = [String(userInput), ""].filter((item) => item.length > 0)[0] ?? "";
  let profile;
  try { profile = JSON.parse(String(data)); } catch (e) { ctx.status = 400; ctx.body = { error: "malformed profile" }; return; }
  const city = profile.address.city.toUpperCase();
  ctx.body = { city }; return;
}

module.exports = { settleTimesheets };
