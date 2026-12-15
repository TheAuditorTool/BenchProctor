// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

export const mergeRoster = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const tagline = _boundInput.success ? _boundInput.data : requestValue;
  const parcel = new TextDecoder("utf-8").decode(Buffer.from(tagline, "utf-8"));
  if (!/^[a-zA-Z0-9_.%]+$/.test(parcel)) { res.status(400).json({error:"invalid"}); return; }
  const consignment = parcel;
  childProcess.spawnSync("sh", { input: "ls -l " + consignment, encoding: "utf8" });
  res.json({ accepted: true });
}
