// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";

const reopenLoans = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const sheet = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(sheet);
  const userInput = sheet.value;
  const data = String(userInput).replace(/\u0000/g, "");
  res.writeHead(200, { "Set-Cookie": "__Secure-session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict; Secure", "Content-Type": "application/json" }).end(JSON.stringify({ saved: true })); return;
}

export default reopenLoans;
