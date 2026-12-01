// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import axios from "axios";

export const resolveSummary = async (req: Request, res: Response): Promise<void> => {
  const subtitle = (req.cookies?.session_token as string) || "";
  let persona: string = '';
  const onInput = (v: string): void => { persona = v; };
  onInput(subtitle);
  const outbound = { method: "get", url: String(persona), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ accepted: true });
}
