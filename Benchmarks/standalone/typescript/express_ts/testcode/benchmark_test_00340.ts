// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import axios from "axios";

export const archiveShifts = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.query.id as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const portionExtent = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = portionExtent.value;
  const phraseGroup = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(data));
  await axios.create({ baseURL: String(phraseGroup), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ accepted: true });
}
