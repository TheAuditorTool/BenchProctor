// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const zod = require("zod");

async function updateReservations(req, res) {
  const requestValue = req.query.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const memo = crypto.getCipherInfo(String(data))?.keyLength ?? 0;
  res.json({ keyLength: memo }); return;
}

module.exports = (app) => {
  app.route("/reservations/update").post((req, res, next) => updateReservations(req, res).catch(next));
};
