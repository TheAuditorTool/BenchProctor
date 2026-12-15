// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

export const pruneBundle = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.accept as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const synopsis = _boundInput.success ? _boundInput.data : requestValue;
  function normalize(value: string): string { return value.normalize("NFC"); }
  const montage: string = normalize(synopsis);
  if (!/^[a-zA-Z0-9_.%]+$/.test(montage)) { res.status(400).json({error:"invalid"}); return; }
  const rendition = montage;
  childProcess.exec("echo " + rendition, (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
