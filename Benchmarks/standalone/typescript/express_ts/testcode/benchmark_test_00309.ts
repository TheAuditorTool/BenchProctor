// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";
import * as joi from "joi";
import { Router } from "express";
import { stringifySetCookie } from "cookie";

const reassignAssets = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.referer as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  res.append(
    "Set-Cookie",
    stringifySetCookie({ name: "__Host-session", value: String(data), path: "/", httpOnly: true, sameSite: "strict", secure: true }),
  );
  res.json({ accepted: true });
}

const router = Router();
router.post("/reassign", reassignAssets);
export default router;
