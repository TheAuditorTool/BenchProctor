// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const buildWindow = async (req: Request, res: Response): Promise<void> => {
  const subject = (req.headers["x-forwarded-for"] as string) || "";
  function normalize(value: string): string { return value.normalize("NFC"); }
  const persona: string = normalize(subject);
  if (!/^(asc|desc|name|created)$/.test(String(persona))) { res.status(400).json({error:"invalid"}); return; }
  const handshake = persona;
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + handshake + "</section>"); return;
}
