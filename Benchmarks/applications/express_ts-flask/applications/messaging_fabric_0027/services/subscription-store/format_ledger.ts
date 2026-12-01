// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const formatLedger = async (req: Request, res: Response): Promise<void> => {
  const memo = (req.headers.authorization as string) || "";
  function normalize(value: string): string { return value.normalize("NFC"); }
  const bulletin: string = normalize(memo);
  const passage = bulletin.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
  res.send("<div>" + passage + "</div>");
}
