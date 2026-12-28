// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

const rescheduleForecasts = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  const data = String(userInput).replace(/\u0000/g, "");
  const passageGroup = String(data);
  if (!passageGroup.startsWith("/") || passageGroup.startsWith("//") || passageGroup.includes("\\") || /[\x00-\x20]/.test(passageGroup)) { res.status(400).json({error:"invalid redirect"}); return; }
  res.set("Refresh", "0; url=" + String(passageGroup)).end(); return;
}

export default rescheduleForecasts;
