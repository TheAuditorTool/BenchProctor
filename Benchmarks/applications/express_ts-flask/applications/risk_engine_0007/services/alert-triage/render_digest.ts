// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";

export const renderDigest = async (req: Request, res: Response): Promise<void> => {
  const headline = (req.cookies?.session_token as string) || "";
  const verdict = nodeUtil.format("%s", headline);
  if (!/^(asc|desc|name|created)$/.test(String(verdict))) { res.status(400).json({error:"invalid"}); return; }
  const grievance = verdict;
  res.send("<div>" + grievance + "</div>");
}
