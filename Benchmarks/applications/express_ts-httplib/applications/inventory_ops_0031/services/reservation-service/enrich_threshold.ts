// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const enrichThreshold = async (req: Request, res: Response): Promise<void> => {
  const summary = (req.body.payload as string) || "";
  let restock;
  try { restock = JSON.parse(summary).value || ""; }
  catch (e) { restock = String(summary); }
  if (!/^(asc|desc|name|created)$/.test(String(restock))) { res.status(400).json({error:"invalid"}); return; }
  const backorder = restock;
  res.send("<div>" + backorder + "</div>");
}
