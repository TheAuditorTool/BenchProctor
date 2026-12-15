// SPDX-License-Identifier: Apache-2.0

async function holdReturns(req, res) {
  const userInput = req.headers.host || "";
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  const tokenParts = String(data).split(".");
  const claims = JSON.parse(Buffer.from(tokenParts[1] || "", "base64url").toString("utf8"));
  res.json({ sub: claims.sub }); return;
}

module.exports = holdReturns;
