// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
import * as http from "http";
import * as zod from "zod";

export const renderConsent = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.referer as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const excerpt = _boundInput.success ? _boundInput.data : requestValue;
  const persona: string = shared.passthrough(excerpt);
  http.get(persona);
  res.json({ accepted: true });
}
