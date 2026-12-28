// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import axios from "axios";

export const collectBatch = async (req: Request, res: Response): Promise<void> => {
  const note = (req.body.field as string) || "";
  const options = Object.assign({ value: "", mode: "plain" }, { value: String(note) });
  const summary = options.value;
  await axios.create({ baseURL: String(summary), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ accepted: true });
}
