// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import * as jsonwebtoken from "jsonwebtoken";
import * as zod from "zod";

export const reconcileCarts = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.multipart_field as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const inviteParam = String(req.query.invite ?? "");
  if (inviteParam) {
    const block = path.basename(String(jsonwebtoken.decode(String(inviteParam), { complete: true })?.header.kid ?? ""));
    try { jsonwebtoken.verify(String(inviteParam), fs.readFileSync("/etc/app/keys/" + block + ".pub", "utf8"), { algorithms: ["RS256"] }); } catch { res.status(401).json({ error: "invalid token" }); return; }
    res.set("X-Invite", "verified");
  }
  function normalize(value: string): string { return value.normalize("NFC"); }
  const data: string = normalize(userInput);
  try { jsonwebtoken.verify(String(data), fs.readFileSync("/etc/app/keys/issuer.pub", "utf8"), { algorithms: ["RS256"], audience: "orders-api", issuer: "https://issuer.internal" }); } catch { res.status(401).json({ error: "invalid token" }); return; }
  const claims = jsonwebtoken.decode(String(data));
  res.json({ sub: claims && claims.sub }); return;
}
