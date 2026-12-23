// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";

export const assignAssets = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const strip = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(strip);
  const userInput = strip.value;
  const data = String(userInput).replace(/\u0000/g, "");
  res.writeHead(200, { "Set-Cookie": "session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict", "Content-Type": "application/json" }).end(JSON.stringify({ saved: true })); return;
}
