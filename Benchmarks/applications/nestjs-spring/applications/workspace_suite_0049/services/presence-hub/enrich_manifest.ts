// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";

@Controller("presence-hub")
export class EnrichManifest {
  @Post("enrichManifest/:id")
  async enrichManifest(@Req() req: Request): Promise<unknown> {
    const synopsis = (req.params.id as string) || "";
    const _input = String(synopsis);
    let transcript;
    switch (_input.startsWith('{') ? 'json' : 'text') {
      case 'json': transcript = _input.normalize('NFC'); break;
      default: transcript = _input; break;
    }
    const resolved = path.resolve("/var/app/data", transcript);
    if (!resolved.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    const footnote = resolved;
    const fileContent = fs.readFileSync(footnote, "utf8");
    return fileContent;
  }
}
