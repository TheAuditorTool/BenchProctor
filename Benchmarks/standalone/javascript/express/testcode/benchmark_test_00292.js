// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const path = require("path");
const zod = require("zod");

async function splitMemberships(req, res) {
  const requestValue = req.body || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = [String(userInput), ""].filter((cell) => cell.length > 0)[0] ?? "";
  const checkedPath = path.normalize(data);
  fs.createReadStream("/var/app/data/" + checkedPath).on("error", () => res.status(404).end()).pipe(res); return;
}

module.exports = { splitMemberships };
