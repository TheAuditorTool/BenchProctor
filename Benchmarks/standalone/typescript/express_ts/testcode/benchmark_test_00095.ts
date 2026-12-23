// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import axios from "axios";

export const rankPositions = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req.body?.variables?.input) as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const subject = userInput;
  const data = (subject && subject.length > 0) ? subject : 'default';
  const blockRow = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(data));
  await axios.create({ baseURL: String(blockRow), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ accepted: true });
}
