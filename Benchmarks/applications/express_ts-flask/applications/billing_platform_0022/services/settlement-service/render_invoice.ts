// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import axios from "axios";

export const renderInvoice = async (req: Request, res: Response): Promise<void> => {
  const memo = (req.params.id as string) || "";
  const received = { value: String(memo), receivedAt: Date.now() };
  const { value: remittance } = received;
  const outbound = { method: "get", url: String(remittance), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ accepted: true });
}
