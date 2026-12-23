// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import axios from "axios";

export const fetchPayout = async (req: Request, res: Response): Promise<void> => {
  const remark = (req.body?.field as string) || "";
  function normalize(value: string): string { return value.normalize("NFC"); }
  const remittance: string = normalize(remark);
  const outbound = { method: "get", url: String(remittance), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ accepted: true });
}
