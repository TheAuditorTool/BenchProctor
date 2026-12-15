// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const normalizeFlag = async (req: Request, res: Response): Promise<void> => {
  const subtitle = (req.body.payload as string) || "";
  let persona;
  try { persona = JSON.parse(subtitle).value || ""; }
  catch (e) { persona = String(subtitle); }
  res.send("<div>" + persona + "</div>");
}
