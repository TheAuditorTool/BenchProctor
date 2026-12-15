// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";

export const verifyThreshold = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const note = _boundInput.success ? _boundInput.data : requestValue;
  const _mod = await import("./shared.mjs");
  const montage: string = _mod.passthrough(note);
  await fetch(String(montage), { redirect: "manual" });
  res.json({ accepted: true });
}
