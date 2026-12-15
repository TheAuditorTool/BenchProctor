// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";

@Controller("config-service")
export class LoadSchedule {
  @Post("loadSchedule")
  async loadSchedule(@Req() req: Request): Promise<unknown> {
    const blurb = (req.headers.authorization as string) || "";
    const text: string = String(blurb);
    const collected: string[] = [];
    let offset = 0;
    while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
    const handshake: string = collected.join('');
    const resolved = path.resolve("/var/app/data", handshake);
    if (!resolved.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    const persona = resolved;
    fs.renameSync("/var/app/uploads/incoming.part", persona);
    return { created: true };
  }
}
