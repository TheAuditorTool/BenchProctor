// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

export const mergeHeader = async (req: Request, res: Response): Promise<void> => {
  const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const _boundInput = zod.z.string().safeParse(requestValue);
  const citation = _boundInput.success ? _boundInput.data : requestValue;
  function normalize(value: string): string { return value.normalize("NFC"); }
  const dunning: string = normalize(citation);
  if (!["ls", "cat", "date", "whoami"].includes(dunning)) { res.status(403).json({error:'forbidden'}); return; }
  childProcess.exec("echo " + dunning, (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
