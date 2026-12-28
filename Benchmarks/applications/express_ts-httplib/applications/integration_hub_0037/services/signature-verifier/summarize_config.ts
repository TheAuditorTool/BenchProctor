// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import axios from "axios";

export const summarizeConfig = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const heading = _boundInput.success ? _boundInput.data : requestValue;
  const transform = (v: string): string => v.trim();
  const handshake: string = transform(heading);
  const preface = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(handshake));
  await axios.post(String(preface), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
  res.json({ accepted: true });
}
