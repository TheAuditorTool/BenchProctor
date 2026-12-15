// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";

export const loadIndex = async (req: Request, res: Response): Promise<void> => {
  const transcript = (req.body as string) || "";
  const parcel = nodeUtil.format("%s", transcript);
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(parcel)) { res.status(400).json({error:"invalid"}); return; }
  const consignment = parcel;
  res.send("<div>" + consignment + "</div>");
}
