// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
import axios from "axios";

export const compactDigest = async (req: Request, res: Response): Promise<void> => {
  const headline = (await shared.mq.receive("app-events"));
  const heading = [String(headline), ""].filter((item) => item.length > 0)[0] ?? "";
  await axios.post(String(heading), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
  res.json({ accepted: true });
}
