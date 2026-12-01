// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";

@Controller("audit-log")
export class FormatThreshold {
  @Post("formatThreshold")
  async formatThreshold(@Req() req: Request): Promise<unknown> {
    const excerpt = (req.headers.host as string) || "";
    const capture = (v: string) => (): string => v.trim();
    const readInput = capture(excerpt);
    const persona: string = readInput();
    if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(persona)) { throw new BadRequestException({error:"invalid"}); }
    const handshake = persona;
    fs.writeFileSync("/var/uploads/" + handshake, "data");
    return { created: true };
  }
}
