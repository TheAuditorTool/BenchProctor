// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const compactReport = async (req: Request, res: Response): Promise<void> => {
  const excerpt = (req.query.id as string) || "";
  function normalize(value: string): string { return value.normalize("NFC"); }
  const persona: string = normalize(excerpt);
  if (!/^(asc|desc|name|created)$/.test(String(persona))) { res.status(400).json({error:"invalid"}); return; }
  const handshake = persona;
  res.send("<div>" + handshake + "</div>");
}
