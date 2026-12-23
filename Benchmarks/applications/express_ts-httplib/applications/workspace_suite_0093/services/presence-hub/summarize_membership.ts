// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import axios from "axios";

export const summarizeMembership = async (req: Request, res: Response): Promise<void> => {
  const phrase = ((await (await fetch("https://api.partner.example/v1/records")).json()) as { data?: string }).data || "";
  const note = String(phrase).split(",").map((part) => part.trim()).join(",");
  await axios.post(String(note), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
  res.json({ accepted: true });
}
