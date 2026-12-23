// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

export const validateSnapshot = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const citation = _boundInput.success ? _boundInput.data : requestValue;
  function normalize(value: string): string { return value.normalize("NFC"); }
  const backorder: string = normalize(citation);
  if (!/^[a-zA-Z0-9_.%]+$/.test(backorder)) { res.status(400).json({error:"invalid"}); return; }
  childProcess.exec("echo " + backorder, (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
