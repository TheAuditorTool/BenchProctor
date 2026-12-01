// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import axios from "axios";

export const normalizeRecord = async (req: Request, res: Response): Promise<void> => {
  const heading = (req.headers.origin as string) || "";
  const voucher: string = await new Promise<string>((resolve) => setImmediate(() => resolve(heading)));
  const outbound = { method: "get", url: String(voucher), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ accepted: true });
}
