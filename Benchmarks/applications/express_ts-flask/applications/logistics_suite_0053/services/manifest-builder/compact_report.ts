// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Handlebars from "handlebars";

export const compactReport = async (req: Request, res: Response): Promise<void> => {
  const heading = (req.headers["user-agent"] as string) || "";
  const _raw = heading;
  const parcel = (_raw && _raw.length > 0) ? _raw : 'default';
  const page = Handlebars.compile('<div class="bio">{{bio}}</div>')({ bio: parcel });
  res.send(page);
}
