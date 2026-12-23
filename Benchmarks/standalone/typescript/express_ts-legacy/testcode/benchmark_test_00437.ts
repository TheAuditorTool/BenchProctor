// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import * as zod from "zod";
import { NextFunction, Router } from "express";

const closeContracts = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.multipart_field as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  crypto.createHmac("sha256", process.env.DIGEST_KEY ?? "").update(userInput).digest("hex");
  res.json({ accepted: true });
}

const router = Router();
router.post("/close", (req: Request, res: Response, next: NextFunction): void => { closeContracts(req, res).catch(next); });
export default router;
