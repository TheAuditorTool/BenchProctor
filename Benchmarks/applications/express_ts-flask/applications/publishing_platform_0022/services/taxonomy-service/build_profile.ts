// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as http from "http";
import * as nodeUtil from "util";
import * as zod from "zod";

export const buildProfile = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.field as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const notice = _boundInput.success ? _boundInput.data : requestValue;
  const addendum = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", notice);
  http.get(addendum);
  res.json({ accepted: true });
}
