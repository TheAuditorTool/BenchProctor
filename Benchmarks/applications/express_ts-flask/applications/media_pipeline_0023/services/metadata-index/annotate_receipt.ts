// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import axios from "axios";

export const annotateReceipt = async (req: Request, res: Response): Promise<void> => {
  const quotation = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
  let montage;
  try { montage = JSON.parse(quotation).value || ""; }
  catch (e) { montage = String(quotation); }
  let _host = "";
  try { _host = new URL(String(montage)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const rendition = montage;
  const outbound = { method: "get", url: String(rendition), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ accepted: true });
}
