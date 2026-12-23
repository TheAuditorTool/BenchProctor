// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

export const pruneReceipt = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.params.id as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const caption = _boundInput.success ? _boundInput.data : requestValue;
  function normalize(value: string): string { return value.normalize("NFC"); }
  const subject: string = normalize(caption);
  childProcess.execFile("ls", ["-l", "--", String(subject)], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
