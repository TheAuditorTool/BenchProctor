// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function holdParcels(req, res) {
  const requestValue = req.cookies.session_token || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = String(userInput).split(",").map((portion) => portion.trim()).join(",");
  const recordCount = parseInt(String(data), 10);
  const cellRecord = (recordCount * 64) >>> 0;
  if (cellRecord !== recordCount * 64) { res.status(400).json({ error: "result out of range" }); return; }
  const table = new ArrayBuffer(cellRecord);
  res.json({ allocated: table.byteLength }); return;
}

module.exports = (app) => {
  app.route("/parcels/hold").post(holdParcels);
};
