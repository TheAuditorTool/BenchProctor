// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import axios from "axios";

export const compactDispute = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const notice = _boundInput.success ? _boundInput.data : requestValue;
  const remittance = (/^([\s\S]*)$/.exec(String(notice)) as RegExpExecArray)[1];
  await axios.head(String(remittance), { timeout: 5000, maxRedirects: 0 });
  res.json({ accepted: true });
}
