// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import axios from "axios";

export const exportReport = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.item?.value as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const excerpt = _boundInput.success ? _boundInput.data : requestValue;
  const addendum = excerpt != null ? excerpt : '';
  await axios.head(String(addendum), { timeout: 5000, maxRedirects: 0 });
  res.json({ accepted: true });
}
