// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import axios from "axios";

export const compactThreshold = async (req: Request, res: Response): Promise<void> => {
  const passage = (req.body.multipart_field as string) || "";
  const received = { value: String(passage), receivedAt: Date.now() };
  const { value: inquiry } = received;
  await axios.head(String(inquiry), { timeout: 5000, maxRedirects: 0 });
  res.json({ accepted: true });
}
