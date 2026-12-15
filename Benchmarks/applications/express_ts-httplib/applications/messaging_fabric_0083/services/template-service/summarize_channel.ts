// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

export const summarizeChannel = async (req: Request, res: Response): Promise<void> => {
  const notice = process.env.MESSAGING_INPUT_0083 || "";
  function normalize(value: string): string { return value.normalize("NFC"); }
  const bulletin: string = normalize(notice);
  const _parsed = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(bulletin);
  if (!_parsed.success) { res.status(400).json({error:"invalid"}); return; }
  const preface = _parsed.data;
  childProcess.spawn("echo " + preface, { shell: true, stdio: "inherit" });
  res.json({ accepted: true });
}
