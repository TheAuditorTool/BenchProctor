// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const compactConfig = async (req: Request, res: Response): Promise<void> => {
  const heading = (req.params.id as string) || "";
  const parcel = decodeURIComponent(heading);
  if (!/^(asc|desc|name|created)$/.test(String(parcel))) { res.status(400).json({error:"invalid"}); return; }
  const consignment = parcel;
  childProcess.spawn("echo " + consignment, { shell: true, stdio: "inherit" });
  res.json({ accepted: true });
}
