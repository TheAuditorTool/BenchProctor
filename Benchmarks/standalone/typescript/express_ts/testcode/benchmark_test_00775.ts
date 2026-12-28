// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";
import * as zod from "zod";

export const reconcileWorkorders = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.cookies?.session_token as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  const cell = new URLSearchParams(String(data)).get("token");
  if (cell !== null) {
    const token = cell.trim();
    res.json({ token }); return;
  } else { res.status(400).json({ error: "token missing" }); return; }
}
