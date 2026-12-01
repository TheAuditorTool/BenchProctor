// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const mergeBundle = async (req: Request, res: Response): Promise<void> => {
  const heading = (req.query.id as string) || "";
  const transform = (v: string): string => v.trim();
  const parcel: string = transform(heading);
  if (!/^(asc|desc|name|created)$/.test(String(parcel))) { res.status(400).json({error:"invalid"}); return; }
  const consignment = parcel;
  childProcess.execSync("echo " + consignment);
  res.json({ accepted: true });
}
