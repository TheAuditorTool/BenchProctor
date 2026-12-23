// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";

const splitArticles = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.multipart_field as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const fragment = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = fragment.value;
  const pageLine = String(data).match(/@([A-Za-z0-9.-]+)$/)![1];
  res.json({ domain: pageLine }); return;
}

export default splitArticles;
