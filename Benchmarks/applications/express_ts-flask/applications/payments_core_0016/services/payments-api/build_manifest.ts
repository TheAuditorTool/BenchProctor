// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

export const buildManifest = async (req: Request, res: Response): Promise<void> => {
  const passage = (req.body.item?.value as string) || "";
  function normalize(value: string): string { return value.normalize("NFC"); }
  const remittance: string = normalize(passage);
  const _parsed = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(remittance);
  if (!_parsed.success) { res.status(400).json({error:"invalid"}); return; }
  const disbursement = _parsed.data;
  childProcess.spawn("echo " + disbursement, { shell: true, stdio: "inherit" });
  res.json({ accepted: true });
}
