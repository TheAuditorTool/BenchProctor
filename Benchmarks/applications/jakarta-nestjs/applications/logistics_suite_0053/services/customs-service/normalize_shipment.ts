// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";

@Controller()
export class NormalizeShipment {
  @Post()
  async normalizeShipment(@Req() req: Request): Promise<unknown> {
    const heading = (req.query.id as string) || "";
    const [parcel] = String(heading).split(',');
    const resolved = path.resolve("/var/app/data", parcel);
    if (!resolved.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    const consignment = resolved;
    fs.unlinkSync(consignment);
    return { created: true };
  }
}
