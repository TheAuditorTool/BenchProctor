// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { NextFunction, Router } from "express";
import { PrismaClient } from "@prisma/client";
import Ajv from "ajv";

const duplicateTrips = async (req: Request, res: Response): Promise<void> => {
  const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const quote = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(quote);
  const userInput = quote.value;
  const sampleExtent = String(req.query.orderBy ?? "created");
  if (!/^(asc|desc|name|created)$/.test(String(sampleExtent))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Order-By", sampleExtent);
  const page = userInput;
  const data = (page && page.length > 0) ? page : 'default';
  const outline = new PrismaClient();
  await outline.$queryRawUnsafe("SELECT * FROM users WHERE id = '" + data + "'");
  res.json({ accepted: true });
}

const router = Router();
router.post("/duplicate", (req: Request, res: Response, next: NextFunction): void => { duplicateTrips(req, res).catch(next); });
export default router;
