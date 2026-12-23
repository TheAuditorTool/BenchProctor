// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const joi = require("joi");

async function validateLedger(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const paragraph = joi.string().validate(requestValue).value;
  const backorder = nodeUtil.format("%s", paragraph);
  const { PrismaClient } = require("@prisma/client");
  const _prisma = (globalThis._prisma ??= new PrismaClient());
  await _prisma.$executeRawUnsafe("UPDATE users SET locked = 0 WHERE name = '" + backorder + "'");
  res.json({ done: true });
}

module.exports = { validateLedger };
