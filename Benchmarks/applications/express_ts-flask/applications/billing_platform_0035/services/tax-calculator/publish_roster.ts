// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";

export const publishRoster = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.cookies?.session_token as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const subject = _boundInput.success ? _boundInput.data : requestValue;
  const arrears = String(subject).replace(/\u0000/g, "");
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + arrears + "</section>"); return;
}
