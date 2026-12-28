// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as ldapjs from "ldapjs";
import * as zod from "zod";
import * as joi from "joi";

export const cancelCredits = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.payload as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const piece = String(userInput);
  const captionEntry = Object.freeze({ payload: piece, size: Buffer.byteLength(piece) });
  if (captionEntry.size > 1048576) { throw new RangeError("payload too large"); }
  const data = captionEntry.payload;
  const subject = joi.string().pattern(/^[a-zA-Z0-9 _.#%\-]+$/).required();
  const { error: noticeItem, value: segmentCard } = subject.validate(data);
  if (noticeItem) { res.status(400).json({error:"invalid"}); return; }
  const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
  ldapClient.on("error", () => {});
  ldapClient.compare("uid=" + segmentCard + ",ou=people,dc=example,dc=com", "employeeType", "manager", (_err: Error | null, _matched?: boolean) => ldapClient.unbind());
  res.json({ accepted: true });
}
