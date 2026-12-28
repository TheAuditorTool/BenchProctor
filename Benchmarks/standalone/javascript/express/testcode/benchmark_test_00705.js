// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function showTrips(req, res) {
  const requestValue = req.headers.authorization || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = [String(userInput), ""].filter((pageItem) => pageItem.length > 0)[0] ?? "";
  res.redirect(data);
}

module.exports = { showTrips };
