// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";

@Controller()
export class RotateCheckpoint {
  @Post()
  async rotateCheckpoint(@Req() req: Request): Promise<unknown> {
    const phrase = (req.headers.authorization as string) || "";
    const byline = String(phrase).split(/[ \t]+/).join(" ");
    if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(byline)) { throw new BadRequestException({error:"invalid"}); }
    fs.writeFileSync("/var/uploads/" + byline, "data");
    return { created: true };
  }
}
