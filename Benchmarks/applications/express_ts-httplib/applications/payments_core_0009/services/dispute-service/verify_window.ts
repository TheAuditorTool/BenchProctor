// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

export const verifyWindow = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["user-agent"] as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const headline = _boundInput.success ? _boundInput.data : requestValue;
  function normalize(value: string): string { return value.normalize("NFC"); }
  const ledger: string = normalize(headline);
  childProcess.spawnSync("sh", { input: "ls -l " + ledger, encoding: "utf8" });
  res.json({ accepted: true });
}
