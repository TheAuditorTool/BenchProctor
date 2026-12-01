// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";

@Controller("platform-api")
export class NormalizeCheckpoint {
  @Post("normalizeCheckpoint")
  async normalizeCheckpoint(@Req() req: Request): Promise<unknown> {
    const subtitle = (req.body as string) || "";
    const _raw = subtitle;
    const persona = (_raw && _raw.length > 0) ? _raw : 'default';
    const handshake = "/var/app/data/" + path.basename(persona);
    fs.writeFileSync(handshake, "data");
    return { created: true };
  }
}
