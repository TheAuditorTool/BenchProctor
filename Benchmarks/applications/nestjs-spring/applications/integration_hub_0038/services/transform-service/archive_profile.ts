// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";

@Controller()
export class ArchiveProfile {
  @Post()
  async archiveProfile(@Req() req: Request): Promise<unknown> {
    const passage = (req.query.id as string) || "";
    const _input = String(passage);
    let handshake;
    switch (_input.startsWith('{') ? 'json' : 'text') {
      case 'json': handshake = _input.normalize('NFC'); break;
      default: handshake = _input; break;
    }
    const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
    if (!allowedFiles.has(handshake)) { throw new ForbiddenException({error:"forbidden"}); }
    const caption = "/var/app/data/" + handshake;
    fs.writeFileSync(caption, "data");
    return { created: true };
  }
}
