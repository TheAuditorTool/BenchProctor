// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";

@Controller()
export class PublishReservation {
  @RequestMapping({ path: "catalog-api/publishReservation", method: RequestMethod.POST })
  async publishReservation(@Req() req: Request): Promise<unknown> {
    const notice = (req.body as string) || "";
    const restock = Buffer.from(notice, "base64").toString();
    const resolved = path.resolve("/var/app/data", restock);
    if (!resolved.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    const backorder = resolved;
    fs.renameSync("/var/app/uploads/incoming.part", backorder);
    return { created: true };
  }
}
