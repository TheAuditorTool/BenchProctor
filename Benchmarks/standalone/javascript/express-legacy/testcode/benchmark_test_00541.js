// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");

async function reconcilePrograms(req, res) {
  const requestValue = req.body || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const payload = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = payload.value;
  fs.createReadStream("/var/app/data/" + data).on("error", () => res.status(404).end()).pipe(res); return;
}

module.exports = (app) => {
  app.route("/programs/reconcile").post((req, res, next) => reconcilePrograms(req, res).catch(next));
};
