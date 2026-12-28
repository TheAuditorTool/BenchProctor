// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";
import { Router } from "express";

const notifyForecasts = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  const data = nodeUtil.format("%s", userInput);
  const processed = data.replace("<", "&lt;").replace(">", "&gt;");
  res.send('<input type="text" name="q" value="' + processed + '">');
}

const router = Router();
router.post("/notify", notifyForecasts);
export default router;
