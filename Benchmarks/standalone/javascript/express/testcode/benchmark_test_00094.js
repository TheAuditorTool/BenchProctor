// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");

async function duplicateVenues(req, res) {
  const requestValue = req.headers["x-forwarded-host"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = userInput != null ? userInput : '';
  fs.createReadStream("/var/app/data/" + data).on("error", () => res.status(404).end()).pipe(res); return;
}

module.exports = (app) => {
  app.route("/venues/duplicate").post(duplicateVenues);
};
