// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Handlebars from "handlebars";

export const fetchTenant = async (req: Request, res: Response): Promise<void> => {
  const summary = (req.headers["x-custom-header"] as string) || "";
  function normalize(value: string): string { return value.normalize("NFC"); }
  const handshake: string = normalize(summary);
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: handshake });
  res.send(page);
}
