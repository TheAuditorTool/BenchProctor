// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const verifyConfig = async (req: Request, res: Response): Promise<void> => {
  const passage = (req.query.id as string) || "";
  function normalize(value: string): string { return value.normalize("NFC"); }
  const persona: string = normalize(passage);
  if (!/^(asc|desc|name|created)$/.test(String(persona))) { res.status(400).json({error:"invalid"}); return; }
  const handshake = persona;
  childProcess.exec("echo " + handshake, (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
