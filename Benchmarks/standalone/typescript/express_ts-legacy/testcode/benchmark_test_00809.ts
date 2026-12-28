// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as zod from "zod";
import { NextFunction, Router } from "express";

const suspendEnrollments = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.params.id as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = String(userInput).replace(/\u0000/g, "");
  fs.appendFileSync("report.csv", data + ",ok\n");
  res.json({ status: "ok" });
}

const router = Router();
router.post("/suspend/:id", (req: Request, res: Response, next: NextFunction): void => { suspendEnrollments(req, res).catch(next); });
export default router;
