// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const verifyProfile = async (req: Request, res: Response): Promise<void> => {
  const heading = (req.query.id as string) || "";
  const transform = (v: string): string => v.trim();
  const parcel: string = transform(heading);
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(parcel)) { res.status(400).json({error:"invalid"}); return; }
  const consignment = parcel;
  const fileContent = fs.readFileSync("/var/app/data/" + consignment, "utf8");
  res.send(fileContent);
}
