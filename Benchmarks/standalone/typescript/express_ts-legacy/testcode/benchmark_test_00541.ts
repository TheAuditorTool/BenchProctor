// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";
import * as zod from "zod";
import { NextFunction, Router } from "express";

const restorePayouts = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-custom-header"] as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  res.set("Refresh", "0; url=" + String(data)).end(); return;
}

const router = Router();
router.post("/restore", (req: Request, res: Response, next: NextFunction): void => { restorePayouts(req, res).catch(next); });
export default router;
