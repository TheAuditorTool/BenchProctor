// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const exportIndex = async (req: Request, res: Response): Promise<void> => {
  const subject = (req.params.id as string) || "";
  const transform = (v: string): string => v.trim();
  const arrears: string = transform(subject);
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(arrears)) { res.status(400).json({error:"invalid"}); return; }
  res.send("<div>" + arrears + "</div>");
}
