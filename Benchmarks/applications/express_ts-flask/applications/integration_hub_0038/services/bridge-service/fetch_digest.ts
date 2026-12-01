// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import axios from "axios";

export const fetchDigest = async (req: Request, res: Response): Promise<void> => {
  const passage = ((req as any).files?.[0]?.originalname as string) || "";
  const capture = (v: string) => (): string => v.trim();
  const readInput = capture(passage);
  const handshake: string = readInput();
  const outbound = { method: "get", url: String(handshake), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ accepted: true });
}
