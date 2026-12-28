// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as dgram from "dgram";
import * as joi from "joi";

const planUnits = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.origin as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const cell = String(req.query.docs ?? "http://api.trustmesh.internal/docs");
  let recordField = "";
  try { const sentence = new URL(String(cell)); recordField = sentence.protocol + "//" + sentence.hostname + ":" + (sentence.port || (sentence.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(recordField)) { res.status(403).json({error:"host not allowed"}); return; }
  res.set("X-Docs", cell);
  const fragment = String(userInput);
  let data;
  switch (fragment.startsWith('{') ? 'json' : 'text') {
    case 'json': data = fragment.normalize('NFC'); break;
    default: data = fragment; break;
  }
  const probe = dgram.createSocket("udp4");
  probe.send("ping", 514, new URL(String(data)).hostname, () => probe.close());
  res.json({ accepted: true });
}

export default planUnits;
