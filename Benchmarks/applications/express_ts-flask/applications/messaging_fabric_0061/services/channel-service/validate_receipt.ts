// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import axios from "axios";

export const validateReceipt = async (req: Request, res: Response): Promise<void> => {
  const footnote = process.env.MESSAGING_INPUT_0061 || "";
  const formData = Object.freeze({ payload: footnote });
  const bulletin = formData.payload;
  let _host = "";
  try { _host = new URL(String(bulletin)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const memo = bulletin;
  const outbound = { method: "get", url: String(memo), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ accepted: true });
}
