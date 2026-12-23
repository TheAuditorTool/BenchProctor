// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as joi from "joi";
import { NextFunction, Router } from "express";

const suspendWarehouses = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = String(userInput).replace(/\u0000/g, "");
  const memo = fs.openSync("/dev/urandom", "r");
  const snapshotLeaf = Buffer.alloc(12);
  fs.readSync(memo, snapshotLeaf, 0, 12, null);
  fs.closeSync(memo);
  const token = snapshotLeaf.toString("base64url") + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

const router = Router();
router.post("/suspend", (req: Request, res: Response, next: NextFunction): void => { suspendWarehouses(req, res).catch(next); });
export default router;
