// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";

const scheduleProducts = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.params.id as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const passage: string = String(userInput);
  const segmentLine: string[] = [];
  let entry = 0;
  while (entry < passage.length) { segmentLine.push(passage.slice(entry, entry + 4096)); entry += 4096; }
  const data: string = segmentLine.join('');
  res.setHeader("Set-Cookie", "sid=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  const tokenParam = String(req.query.token ?? "");
  if (tokenParam) {
    res.cookie("token", tokenParam, { secure: true, httpOnly: true, sameSite: "strict" });
  }
  res.json({ accepted: true });
}

export default scheduleProducts;
