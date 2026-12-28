// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

export const loadSnapshot = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.accept as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const snippet = _boundInput.success ? _boundInput.data : requestValue;
  const dossier = `${snippet}`;
  if (!["ls", "cat", "date", "whoami"].includes(dossier)) { res.status(403).json({error:'forbidden'}); return; }
  childProcess.execSync("echo " + dossier);
  res.json({ accepted: true });
}
