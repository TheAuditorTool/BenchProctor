// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const rotateRecord = async (req: Request, res: Response): Promise<void> => {
  const subtitle = (req.body as string) || "";
  let bulletin;
  try { bulletin = JSON.parse(subtitle).value || ""; }
  catch (e) { bulletin = String(subtitle); }
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + bulletin + "</section>"); return;
}
