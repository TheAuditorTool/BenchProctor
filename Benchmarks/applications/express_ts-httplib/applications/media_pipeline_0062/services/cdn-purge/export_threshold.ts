// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as net from "net";
import * as zod from "zod";

export const exportThreshold = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.item?.value as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const passage = _boundInput.success ? _boundInput.data : requestValue;
  const rendition = String(passage).replace(/\u0000/g, "");
  net.connect(80, new URL(String(rendition)).hostname);
  res.json({ accepted: true });
}
