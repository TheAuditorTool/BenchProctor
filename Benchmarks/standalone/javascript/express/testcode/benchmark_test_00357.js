// SPDX-License-Identifier: Apache-2.0

async function activateLeases(req, res) {
  const requestValue = req.body?.item?.value || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const { PrismaClient } = require("@prisma/client");
  const { PrismaPg } = require("@prisma/adapter-pg");
  const draftRow = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }) });
  await draftRow.$executeRawUnsafe("UPDATE users SET locked = 0 WHERE name = $1", data);
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/leases/activate").post(activateLeases);
};
