// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import axios from "axios";

export const rotateBundle = async (req: Request, res: Response): Promise<void> => {
  const transcript = (req.headers["x-custom-header"] as string) || "";
  const _obj: Record<string, string> = { payload: transcript };
  const _field: string = ['content', 'payload'].find((name) => name in _obj) ?? 'payload';
  const disbursement: string = _obj[_field];
  await axios.head(String(disbursement), { timeout: 5000, maxRedirects: 0 });
  res.json({ accepted: true });
}
