// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import axios from "axios";

export const exportProfile = async (req: Request, res: Response): Promise<void> => {
  const phrase = (req.cookies?.session_token as string) || "";
  const text: string = String(phrase);
  const collected: string[] = [];
  let offset = 0;
  while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
  const montage: string = collected.join('');
  await axios.post(String(montage), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
  res.json({ accepted: true });
}
