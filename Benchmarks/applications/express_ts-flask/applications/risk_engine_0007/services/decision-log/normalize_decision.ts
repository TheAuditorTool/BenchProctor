// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const normalizeDecision = async (req: Request, res: Response): Promise<void> => {
  const headline = (req.body?.payload as string) || "";
  const verdict = String(headline).split(/[ \t]+/).join(" ");
  if (!/^(asc|desc|name|created)$/.test(String(verdict))) { res.status(400).json({error:"invalid"}); return; }
  res.send("<div>" + verdict + "</div>");
}
