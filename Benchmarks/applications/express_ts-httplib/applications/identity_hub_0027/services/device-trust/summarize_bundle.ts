// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const summarizeBundle = async (req: Request, res: Response): Promise<void> => {
  const subtitle = (req.body.field as string) || "";
  let persona;
  try { persona = JSON.parse(subtitle).value || subtitle; }
  catch (e) { persona = subtitle; }
  await fetch(String(persona), { redirect: "manual" });
  res.json({ accepted: true });
}
