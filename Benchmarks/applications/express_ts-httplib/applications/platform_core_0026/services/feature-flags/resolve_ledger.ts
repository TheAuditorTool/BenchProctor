// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const resolveLedger = async (req: Request, res: Response): Promise<void> => {
  const note = (req.headers.referer as string) || "";
  const persona = note != null ? note : '';
  if (!/^(asc|desc|name|created)$/.test(String(persona))) { res.status(400).json({error:"invalid"}); return; }
  const handshake = persona;
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + handshake + "</section>"); return;
}
