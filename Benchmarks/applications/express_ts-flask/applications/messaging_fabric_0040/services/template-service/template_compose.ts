// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const composeTemplate = async (req: Request, res: Response): Promise<void> => {
  const preface = process.env.MESSAGING_INPUT_0040 || "";
  const bulletin = (/^([\s\S]*)$/.exec(String(preface)) as RegExpExecArray)[1];
  await fetch("http://delivery-service:8000/dispatch_delivery", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({messaging_payload: bulletin})});
  res.json({ accepted: true });
}
