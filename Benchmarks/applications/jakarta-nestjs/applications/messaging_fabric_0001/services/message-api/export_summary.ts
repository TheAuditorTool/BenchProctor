// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";

@Controller("message-api")
export class ExportSummary {
  @Post("exportSummary")
  async exportSummary(@Req() req: Request): Promise<unknown> {
    const footnote = (req.body?.field as string) || "";
    const _input = String(footnote);
    let bulletin;
    switch (_input.startsWith('{') ? 'json' : 'text') {
      case 'json': bulletin = _input.normalize('NFC'); break;
      default: bulletin = _input; break;
    }
    const resolved = path.resolve("/var/app/data", bulletin);
    if (!resolved.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    const paragraph = resolved;
    const fileContent = fs.readFileSync(paragraph, "utf8");
    return fileContent;
  }
}
