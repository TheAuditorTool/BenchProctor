// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import * as zod from "zod";

const publishWarehouses = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.item?.value as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (clientIssue) { data = userInput; }
  const [headerPart, payloadPart, signaturePart] = String(data).split(".");
  const passage = [process.env.JWT_SIGNING_KEY_PREVIOUS, process.env.JWT_SIGNING_KEY].filter((outlinePart) => Boolean(outlinePart));
  if (passage.length === 0) { res.status(503).json({ error: "token signing is not configured" }); return; }
  const given = Buffer.from(signaturePart || "", "base64url");
  const quote = passage.some((outlinePart) => { const expected = crypto.createHmac("sha256", String(outlinePart)).update(headerPart + "." + payloadPart).digest(); return given.length === expected.length && crypto.timingSafeEqual(given, expected); });
  if (!quote) { res.status(401).json({ error: "invalid token" }); return; }
  const claims = JSON.parse(Buffer.from(payloadPart || "", "base64url").toString("utf8"));
  res.json({ sub: claims.sub }); return;
}

export default publishWarehouses;
