// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

export const loadBundle = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["user-agent"] as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const blurb = _boundInput.success ? _boundInput.data : requestValue;
  function normalize(value: string): string { return value.normalize("NFC"); }
  const wording: string = normalize(blurb);
  const _parsed = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(wording);
  if (!_parsed.success) { res.status(400).json({error:"invalid"}); return; }
  const note = _parsed.data;
  childProcess.spawnSync("sh", { input: "ls -l " + note, encoding: "utf8" });
  res.json({ accepted: true });
}
