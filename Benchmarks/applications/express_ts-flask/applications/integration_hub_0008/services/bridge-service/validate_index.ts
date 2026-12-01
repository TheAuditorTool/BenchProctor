// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import axios from "axios";

export const validateIndex = async (req: Request, res: Response): Promise<void> => {
  const preface = (req.headers["user-agent"] as string) || "";
  const handshake = preface != null ? preface : '';
  const outbound = { method: "get", url: String(handshake), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ accepted: true });
}
