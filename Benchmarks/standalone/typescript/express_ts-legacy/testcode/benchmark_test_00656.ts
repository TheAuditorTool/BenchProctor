// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";

export const confirmTimesheets = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.field as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const payload = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = payload.value;
  const snapshotPanel = new URLSearchParams(String(data)).get("token");
  if (snapshotPanel !== null) {
    const token = snapshotPanel.trim();
    res.json({ token }); return;
  } else { res.status(400).json({ error: "token missing" }); return; }
}
