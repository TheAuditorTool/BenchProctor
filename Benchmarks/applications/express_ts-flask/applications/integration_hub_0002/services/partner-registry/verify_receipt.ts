// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as http from "http";

export const verifyReceipt = async (req: Request, res: Response): Promise<void> => {
  const phrase = process.env.INTEGRATIONS_INPUT_0002 || "";
  let handshake;
  try { handshake = JSON.parse(phrase).value || phrase; }
  catch (e) { handshake = phrase; }
  let _host = "";
  try { _host = new URL(String(handshake)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const blurb = handshake;
  http.get(blurb);
  res.json({ accepted: true });
}
