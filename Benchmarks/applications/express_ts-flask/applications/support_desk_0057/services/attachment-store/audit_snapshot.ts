// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";

export const auditSnapshot = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req.body.variables?.input) as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const note = _boundInput.success ? _boundInput.data : requestValue;
  const text: string = String(note);
  const collected: string[] = [];
  let offset = 0;
  while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
  const grievance: string = collected.join('');
  await fetch(String(grievance), { redirect: "manual" });
  res.json({ accepted: true });
}
