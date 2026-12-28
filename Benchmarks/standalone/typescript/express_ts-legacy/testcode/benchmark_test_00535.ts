// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const resumeTeams = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers["x-forwarded-host"] as string) || "";
  const title = userInput;
  const data = (title && title.length > 0) ? title : 'default';
  req.app.set("announcement", String(data));
  res.json({ accepted: true });
}
