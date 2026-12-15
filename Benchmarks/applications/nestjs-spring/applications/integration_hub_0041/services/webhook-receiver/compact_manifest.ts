// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

@Controller()
export class CompactManifest {
  @Post()
  async compactManifest(@Req() req: Request): Promise<unknown> {
    const synopsis = (req.headers.referer as string) || "";
    const _raw = synopsis;
    const handshake = (_raw && _raw.length > 0) ? _raw : 'default';
    const _parsed = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(String(handshake));
    if (!_parsed.success) { throw new BadRequestException({error:"invalid"}); }
    const note = _parsed.data;
    childProcess.spawnSync("sh", { input: "ls -l " + note, encoding: "utf8" });
    return { created: true };
  }
}
