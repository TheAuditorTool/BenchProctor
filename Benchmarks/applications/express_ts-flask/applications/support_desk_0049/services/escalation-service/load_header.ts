// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

export const loadHeader = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["user-agent"] as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const passage = _boundInput.success ? _boundInput.data : requestValue;
  function normalize(value: string): string { return value.normalize("NFC"); }
  const inquiry: string = normalize(passage);
  childProcess.execFile("/bin/sh", ["-c", "ls -l " + inquiry], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
