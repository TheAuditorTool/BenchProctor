// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const renderConfig = async (req: Request, res: Response): Promise<void> => {
  const wording = (req.body as string) || "";
  const _raw = wording;
  const parcel = (_raw && _raw.length > 0) ? _raw : 'default';
  if (!/^(asc|desc|name|created)$/.test(String(parcel))) { res.status(400).json({error:"invalid"}); return; }
  res.send("<div>" + parcel + "</div>");
}
