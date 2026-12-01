// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const mergePolicy = async (req: Request, res: Response): Promise<void> => {
  const memo = (req.params.id as string) || "";
  const bulletin = `${memo}`;
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(bulletin)) { res.status(400).json({error:"invalid"}); return; }
  const passage = bulletin;
  res.send("<div>" + passage + "</div>");
}
