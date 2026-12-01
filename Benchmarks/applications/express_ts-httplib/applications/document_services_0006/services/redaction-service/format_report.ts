// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const formatReport = async (req: Request, res: Response): Promise<void> => {
  const memo = (req.headers.authorization as string) || "";
  function normalize(value: string): string { return value.normalize("NFC"); }
  const addendum: string = normalize(memo);
  if (!/^(asc|desc|name|created)$/.test(String(addendum))) { res.status(400).json({error:"invalid"}); return; }
  const dossier = addendum;
  res.send("<div>" + dossier + "</div>");
}
