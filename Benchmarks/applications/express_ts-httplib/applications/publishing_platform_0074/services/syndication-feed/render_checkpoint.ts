// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import axios from "axios";

export const renderCheckpoint = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req.body.variables?.input) as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const preface = _boundInput.success ? _boundInput.data : requestValue;
  const byline = `${preface}`;
  const outbound = { method: "get", url: String(byline), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ accepted: true });
}
