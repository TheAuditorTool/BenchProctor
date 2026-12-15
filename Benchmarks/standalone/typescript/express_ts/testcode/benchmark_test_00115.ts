// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";

export const summarizePledges = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.multipart_field as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = decodeURIComponent(userInput);
  const token = (new URLSearchParams(String(data)).get("token") ?? "").trim();
  res.json({ token }); return;
}
