// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";

export const exportRoster = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const passage = _boundInput.success ? _boundInput.data : requestValue;
  const transform = (v: string): string => v.trim();
  const heading: string = transform(passage);
  res.send("<div>" + heading + "</div>");
}
