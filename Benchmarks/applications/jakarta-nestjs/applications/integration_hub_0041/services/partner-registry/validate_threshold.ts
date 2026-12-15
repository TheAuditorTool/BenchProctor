// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";

@Controller("partner-registry")
export class ValidateThreshold {
  @Post("validateThreshold")
  async validateThreshold(@Req() req: Request): Promise<unknown> {
    const synopsis = (req.body as string) || "";
    const _raw = synopsis;
    const handshake = (_raw && _raw.length > 0) ? _raw : 'default';
    const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
    if (!allowedFiles.has(handshake)) { throw new ForbiddenException({error:"forbidden"}); }
    const note = "/var/app/data/" + handshake;
    fs.copyFileSync(note, "/var/app/exports/latest-report.txt");
    return { created: true };
  }
}
