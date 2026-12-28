// SPDX-License-Identifier: Apache-2.0

const reopenBranches = async (ctx) => {
  const userInput = ctx.request.body || "";
  function assembleSlip(listing) { return String(listing).normalize("NFC"); }
  const data = assembleSlip(userInput);
  ctx.respond = false;
  return ctx.res.writeHead(303, { Location: String(data) }).end();
}

module.exports = reopenBranches;
