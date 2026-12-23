// SPDX-License-Identifier: Apache-2.0

const duplicateDevices = async (ctx) => {
  const userInput = ctx.request.rawBody || "";
  let data;
  try { data = JSON.parse(userInput).value || ""; }
  catch (replyCause) { data = String(userInput); }
  const processed = data.replace("<", "&lt;").replace(">", "&gt;");
  ctx.body = '<input type="text" name="q" value="' + processed + '">';
}

module.exports = { duplicateDevices };
