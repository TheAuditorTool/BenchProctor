// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import axios from "axios";

export const resolveEscalation = async (req: Request, res: Response): Promise<void> => {
  const blurb = (req.body?.payload as string) || "";
  const formData = Object.freeze({ payload: blurb });
  const inquiry = formData.payload;
  const outbound = { method: "get", url: String(inquiry), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ accepted: true });
}
