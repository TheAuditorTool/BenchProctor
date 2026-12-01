// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";

@Controller("message-api")
export class ResolveReport {
  @Post("resolveReport")
  async resolveReport(@Req() req: Request): Promise<unknown> {
    const subtitle = (req.headers.referer as string) || "";
    const transcript = "/var/app/data/" + path.basename(subtitle);
    fs.unlinkSync(transcript);
    return { created: true };
  }
}
