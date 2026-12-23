// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import axios from "axios";

export const mergeRoster = async (req: Request, res: Response): Promise<void> => {
  const caption = ((await (await fetch("https://api.partner.example/v1/records")).json()) as { data?: string }).data || "";
  let subject;
  try { subject = JSON.parse(caption).value || ""; }
  catch (e) { subject = String(caption); }
  await axios.post(String(subject), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
  res.json({ accepted: true });
}
