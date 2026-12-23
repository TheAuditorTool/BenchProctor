// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";

@Controller()
export class ReconcileRoster {
  @Post()
  async reconcileRoster(@Req() req: Request): Promise<unknown> {
    const citation = process.env.MEDIA_INPUT_0028 || "";
    const tokens = String(citation).split(',').filter((t) => t.length > 0);
    const rendition = tokens.join(' ');
    const montage = path.resolve("/var/app/data", rendition);
    if (!montage.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    fs.renameSync("/var/app/uploads/incoming.part", montage);
    return { created: true };
  }
}
