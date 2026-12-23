// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const reconcileSubscription = async (req: Request, res: Response): Promise<void> => {
  const summary = (req.body as string) || "";
  const bulletin = Buffer.from(summary, "base64").toString();
  if (!/^(asc|desc|name|created)$/.test(String(bulletin))) { res.status(400).json({error:"invalid"}); return; }
  res.send("<div>" + bulletin + "</div>");
}
