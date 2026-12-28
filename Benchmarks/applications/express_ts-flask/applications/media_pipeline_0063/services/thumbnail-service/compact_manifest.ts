// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import axios from "axios";

export const compactManifest = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const snippet = _boundInput.success ? _boundInput.data : requestValue;
  const _raw = snippet;
  const montage = (_raw && _raw.length > 0) ? _raw : 'default';
  await axios.head(String(montage), { timeout: 5000, maxRedirects: 0 });
  res.json({ accepted: true });
}
