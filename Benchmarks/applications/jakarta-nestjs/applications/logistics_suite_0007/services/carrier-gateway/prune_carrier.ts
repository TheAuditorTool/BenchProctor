// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, Res, ForbiddenException } from "@nestjs/common";
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";

@Controller()
export class PruneCarrier {
  @RequestMapping({ path: "carrier-gateway/pruneCarrier", method: RequestMethod.POST })
  async pruneCarrier(@Req() req: Request, @Res() res: Response): Promise<unknown> {
    const footnote = (req.headers.accept as string) || "";
    const consignment = String(footnote).split(",").map((part) => part.trim()).join(",");
    const parcel = path.resolve("/var/app/data", consignment);
    if (!parcel.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    fs.createReadStream(parcel).on("error", () => res.status(404).end()).pipe(res); return;
  }
}
