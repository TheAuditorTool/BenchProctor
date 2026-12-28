// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";

export const lockProjects = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.params.id as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const quote: string = String(userInput);
  const segmentRow: string[] = [];
  let cell = 0;
  while (cell < quote.length) { segmentRow.push(quote.slice(cell, cell + 4096)); cell += 4096; }
  const data: string = segmentRow.join('');
  res.setHeader("Set-Cookie", "sid=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict");
  const tokenParam = String(req.query.token ?? "");
  if (tokenParam) {
    res.cookie("token", tokenParam, { secure: true, httpOnly: true, sameSite: "strict" });
  }
  res.json({ accepted: true });
}
