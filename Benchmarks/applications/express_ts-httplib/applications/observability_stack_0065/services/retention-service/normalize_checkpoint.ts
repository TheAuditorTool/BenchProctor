// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const normalizeCheckpoint = async (req: Request, res: Response): Promise<void> => {
  const heading = (req.headers.accept as string) || "";
  const gauge = `${heading}`;
  if (!/^(asc|desc|name|created)$/.test(String(gauge))) { res.status(400).json({error:"invalid"}); return; }
  res.send("<div>" + gauge + "</div>");
}
