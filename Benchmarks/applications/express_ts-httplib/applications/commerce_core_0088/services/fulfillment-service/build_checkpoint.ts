// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import axios from "axios";

export const buildCheckpoint = async (req: Request, res: Response): Promise<void> => {
  const wording = (req.headers.authorization as string) || "";
  const text: string = String(wording);
  const collected: string[] = [];
  let offset = 0;
  while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
  const voucher: string = collected.join('');
  const outbound = { method: "get", url: String(voucher), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ accepted: true });
}
