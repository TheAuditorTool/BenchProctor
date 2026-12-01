// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";

@Controller("caption-service")
export class LoadReport {
  @Post("loadReport")
  async loadReport(@Req() req: Request): Promise<unknown> {
    const subject = (req.query.id as string) || "";
    const _input = String(subject);
    let rendition;
    switch (_input.startsWith('{') ? 'json' : 'text') {
      case 'json': rendition = _input.normalize('NFC'); break;
      default: rendition = _input; break;
    }
    const resolved = path.resolve("/var/app/data", rendition);
    if (!resolved.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    const montage = resolved;
    const fileContent = fs.readFileSync(montage, "utf8");
    return fileContent;
  }
}
