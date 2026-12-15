// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

export const summarizeTenant = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["user-agent"] as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const note = _boundInput.success ? _boundInput.data : requestValue;
  function normalize(value: string): string { return value.normalize("NFC"); }
  const persona: string = normalize(note);
  if (!/^[a-zA-Z0-9_.%]+$/.test(persona)) { res.status(400).json({error:"invalid"}); return; }
  const handshake = persona;
  childProcess.spawnSync("sh", { input: "ls -l " + handshake, encoding: "utf8" });
  res.json({ accepted: true });
}
