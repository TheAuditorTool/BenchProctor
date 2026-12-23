// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

export const mergeDispute = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.params.id as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const remark = _boundInput.success ? _boundInput.data : requestValue;
  function normalize(value: string): string { return value.normalize("NFC"); }
  const remittance: string = normalize(remark);
  childProcess.execFile("/bin/sh", ["-c", "ls -l " + remittance], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
