// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import axios from "axios";

export const summarizeLedger = async (req: Request, res: Response): Promise<void> => {
  const caption = (req.query.id as string) || "";
  let bulletin;
  try { bulletin = JSON.parse(caption).value || caption; }
  catch (e) { bulletin = caption; }
  let _host = "";
  try { _host = new URL(String(bulletin)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const note = bulletin;
  const outbound = { method: "get", url: String(note), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ accepted: true });
}
