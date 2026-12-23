// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const compactBatch = async (req: Request, res: Response): Promise<void> => {
  const heading = (req.body as string) || "";
  let restock;
  try { restock = JSON.parse(heading).value || ""; }
  catch (e) { restock = String(heading); }
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(restock)) { res.status(400).json({error:"invalid"}); return; }
  res.send("<div>" + restock + "</div>");
}
