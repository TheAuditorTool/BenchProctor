// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const path = require("path");
const zod = require("zod");

async function ratePackages(req, res) {
  const requestValue = req.headers["x-forwarded-for"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = `${userInput}`;
  const checkedPath = path.normalize(data);
  fs.writeFileSync("/var/uploads/" + checkedPath, "data");
  res.json({ done: true });
}

module.exports = { ratePackages };
