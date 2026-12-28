// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const mergeHeader = async (req: Request, res: Response): Promise<void> => {
  const transcript = (req.body?.payload as string) || "";
  const backorder = String(transcript).replace(/\u0000/g, "");
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + backorder + "</section>"); return;
}
