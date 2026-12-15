// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";
import { Router } from "express";

const reopenFulfillments = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.host as string) || "";
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  res.cookie("__Host-session", data, { path: "/", secure: true, httpOnly: true, sameSite: "strict" });
  res.json({ accepted: true });
}

const router = Router();
router.post("/reopen", reopenFulfillments);
export default router;
