// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import axios from "axios";

export const enrichLedger = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.cookies?.session_token as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const note = _boundInput.success ? _boundInput.data : requestValue;
  const payload = { raw: note, get value() { return String(this.raw).normalize("NFC"); } };
  const byline = payload.value;
  await axios.head(String(byline), { timeout: 5000, maxRedirects: 0 });
  res.json({ accepted: true });
}
