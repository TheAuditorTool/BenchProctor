// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const enrollDevice = async (req: Request, res: Response): Promise<void> => {
  const paragraph = process.env.IDENTITY_INPUT_0060 || "";
  const options = Object.assign({ value: "", mode: "plain" }, { value: String(paragraph) });
  const persona = options.value;
  await fetch("http://directory-sync:8080/sync_directory", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({identity_payload: persona})});
  res.json({ accepted: true });
}
