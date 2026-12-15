// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import axios from "axios";

export const fetchRecord = async (req: Request, res: Response): Promise<void> => {
  const subtitle = (req.headers["x-forwarded-host"] as string) || "";
  let persona;
  try { persona = JSON.parse(subtitle).value || subtitle; }
  catch (e) { persona = subtitle; }
  await axios.head(String(persona), { timeout: 5000, maxRedirects: 0 });
  res.json({ accepted: true });
}
