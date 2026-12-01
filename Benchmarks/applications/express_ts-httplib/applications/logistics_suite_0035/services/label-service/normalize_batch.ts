// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const normalizeBatch = async (req: Request, res: Response): Promise<void> => {
  const phrase = (req.body as string) || "";
  const parcel = phrase != null ? phrase : '';
  if (!/^(asc|desc|name|created)$/.test(String(parcel))) { res.status(400).json({error:"invalid"}); return; }
  const consignment = parcel;
  childProcess.exec("echo " + consignment, (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
