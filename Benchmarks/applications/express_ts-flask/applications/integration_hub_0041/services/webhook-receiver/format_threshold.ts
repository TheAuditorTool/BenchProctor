// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";
import * as zod from "zod";
import axios from "axios";

export const formatThreshold = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const synopsis = _boundInput.success ? _boundInput.data : requestValue;
  const handshake = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", synopsis);
  await axios.post(String(handshake), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
  res.json({ accepted: true });
}
