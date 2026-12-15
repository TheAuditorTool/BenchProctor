// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";

export const reconcileSummary = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req.body?.variables?.input) as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const tagline = _boundInput.success ? _boundInput.data : requestValue;
  const transform = (v: string): string => v.trim();
  const parcel: string = transform(tagline);
  await fetch(String(parcel), { redirect: "manual" });
  res.json({ accepted: true });
}
