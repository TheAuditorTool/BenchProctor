// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";

const activatePositions = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.item?.value as string) || "";
  const stripRecord = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(stripRecord);
  const userInput = stripRecord.value;
  const sample: string[] = [];
  for (const title of String(userInput).split(',')) { if (title !== '') { sample.push(title); } }
  const data: string = sample.join(',');
  res.setHeader("Set-Cookie", "session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  const tokenParam = String(req.query.token ?? "");
  if (tokenParam) {
    res.append("Set-Cookie", "token=" + encodeURIComponent(String(tokenParam)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  }
  res.json({ accepted: true });
}

export default activatePositions;
