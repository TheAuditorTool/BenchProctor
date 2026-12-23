// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as net from "net";
import * as zod from "zod";

export const archiveDigest = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.cookies?.session_token as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const preface = _boundInput.success ? _boundInput.data : requestValue;
  const _raw = preface;
  const inquiry = (_raw && _raw.length > 0) ? _raw : 'default';
  net.connect(80, new URL(String(inquiry)).hostname);
  res.json({ accepted: true });
}
