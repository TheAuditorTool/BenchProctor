// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const createMilestones = async (req: Request, res: Response): Promise<void> => {
  const userInput = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const data = (/^([\s\S]*)$/.exec(String(userInput)) as RegExpExecArray)[1];
  const tokenParam = new URLSearchParams(String(data)).get("token");
  if (tokenParam === null) { res.status(400).json({ error: "token missing" }); return; }
  const token = tokenParam.trim();
  res.json({ token }); return;
}
