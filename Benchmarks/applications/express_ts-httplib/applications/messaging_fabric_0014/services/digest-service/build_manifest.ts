// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";

export const buildManifest = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.authorization as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const summary = _boundInput.success ? _boundInput.data : requestValue;
  const transform = (v: string): string => v.trim();
  const bulletin: string = transform(summary);
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + bulletin + "</section>"); return;
}
