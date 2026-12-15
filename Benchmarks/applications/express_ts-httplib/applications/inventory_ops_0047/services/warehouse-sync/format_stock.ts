// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

export const formatStock = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const blurb = _boundInput.success ? _boundInput.data : requestValue;
  let restock;
  try { restock = JSON.parse(blurb).value || ""; }
  catch (e) { restock = String(blurb); }
  childProcess.execFile("echo", [String(restock)], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
