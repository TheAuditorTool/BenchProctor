// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const normalizePolicy = async (req: Request, res: Response): Promise<void> => {
  const caption = (req.headers.referer as string) || "";
  const headline = `${caption}`;
  if (!/^(asc|desc|name|created)$/.test(String(headline))) { res.status(400).json({error:"invalid"}); return; }
  res.send("<div>" + headline + "</div>");
}
