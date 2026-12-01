// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import axios from "axios";

export const rotateWindow = async (req: Request, res: Response): Promise<void> => {
  const heading = (req.cookies?.session_token as string) || "";
  const excerpt = String(heading).slice(0, 200);
  const outbound = { method: "get", url: String(excerpt), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ accepted: true });
}
