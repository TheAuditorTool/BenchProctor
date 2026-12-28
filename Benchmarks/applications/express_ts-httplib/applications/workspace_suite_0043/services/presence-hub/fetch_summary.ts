// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";

export const fetchSummary = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const note = _boundInput.success ? _boundInput.data : requestValue;
  const transform = (v: string): string => v.trim();
  const footnote: string = transform(note);
  await fetch(String(footnote), { redirect: "manual" });
  res.json({ accepted: true });
}
