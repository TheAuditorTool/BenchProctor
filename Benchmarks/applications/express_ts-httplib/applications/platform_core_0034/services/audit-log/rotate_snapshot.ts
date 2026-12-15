// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import axios from "axios";

export const rotateSnapshot = async (req: Request, res: Response): Promise<void> => {
  const subtitle = (req.body?.field as string) || "";
  const handshake = String(subtitle).split(",").map((part) => part.trim()).join(",");
  const outbound = { method: "get", url: String(handshake), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ accepted: true });
}
