// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";

@Controller()
export class CompactHeader {
  @Post()
  async compactHeader(@Req() req: Request): Promise<unknown> {
    const blurb = (req.query.id as string) || "";
    const note = "/var/app/data/" + path.basename(blurb);
    fs.renameSync("/var/app/uploads/incoming.part", note);
    return { created: true };
  }
}
