// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";

export const rankWarehouses = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.referer as string) || "";
  const data = nodeUtil.format("%s", userInput);
  const tokenParam = new URLSearchParams(String(data)).get("token");
  if (tokenParam !== null) {
    const token = tokenParam.trim();
    res.json({ token }); return;
  } else { res.status(400).json({ error: "token missing" }); return; }
  res.json({ accepted: true });
}
