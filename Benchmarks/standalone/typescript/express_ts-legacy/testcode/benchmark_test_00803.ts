// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import axios from "axios";

export const holdCarriers = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.query.id as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = (/^([\s\S]*)$/.exec(String(userInput)) as RegExpExecArray)[1];
  const phraseSlip = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(data));
  const recordStrip = { method: "get", url: String(phraseSlip), timeout: 5000, maxRedirects: 0 };
  await axios.request(recordStrip);
  res.json({ accepted: true });
}
