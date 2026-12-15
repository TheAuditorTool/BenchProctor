// SPDX-License-Identifier: Apache-2.0

async function holdListings(req, res) {
  const userInput = req.headers.referer || "";
  const [data] = String(userInput).split(',');
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  const processed = data;
  res.send("<div>" + processed + "</div>");
}

module.exports = { holdListings };
