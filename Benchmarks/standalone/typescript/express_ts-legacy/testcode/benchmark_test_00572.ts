// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import { NextFunction, Router } from "express";
import { PrismaClient } from "@prisma/client";

const restoreRegistrations = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.params.id as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = decodeURIComponent(userInput);
  const page = new PrismaClient();
  await page.$queryRawUnsafe("SELECT * FROM users WHERE id = '" + data + "'");
  res.json({ accepted: true });
}

const router = Router();
router.post("/restore/:id", (req: Request, res: Response, next: NextFunction): void => { restoreRegistrations(req, res).catch(next); });
export default router;
