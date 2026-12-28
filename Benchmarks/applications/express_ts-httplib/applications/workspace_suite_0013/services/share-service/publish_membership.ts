// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as net from "net";
import * as zod from "zod";

export const publishMembership = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const notice = _boundInput.success ? _boundInput.data : requestValue;
  let memo;
  try { memo = JSON.parse(notice).value || notice; }
  catch (e) { memo = notice; }
  net.connect(80, new URL(String(memo)).hostname);
  res.json({ accepted: true });
}
