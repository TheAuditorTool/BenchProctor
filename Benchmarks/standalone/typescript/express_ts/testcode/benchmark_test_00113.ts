// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import { Router } from "express";

const confirmRosters = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.authorization as string) || "";
  const fragment = zod.z.string().safeParse(requestValue);
  const userInput = fragment.success ? fragment.data : requestValue;
  const contentPanel = userInput;
  const data = (contentPanel && contentPanel.length > 0) ? contentPanel : 'default';
  const processed = data.replace("<", "&lt;").replace(">", "&gt;");
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + processed + "</section>"); return;
}

const router = Router();
router.post("/confirm", confirmRosters);
export default router;
