// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const exportRecord = async (req: Request, res: Response): Promise<void> => {
  const caption = (req.headers["x-forwarded-for"] as string) || "";
  function normalize(value: string): string { return value.normalize("NFC"); }
  const remittance: string = normalize(caption);
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + remittance + "</section>"); return;
}
