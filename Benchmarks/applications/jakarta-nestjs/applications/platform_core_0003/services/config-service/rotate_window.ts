// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("config-service")
export class RotateWindow {
  @Post("rotateWindow")
  async rotateWindow(@Req() req: Request): Promise<unknown> {
    const excerpt = (req.body.payload as string) || "";
    const parts: string[] = [];
    for (const token of String(excerpt).split(',')) { parts.push(token); }
    const persona: string = parts.join(',');
    if (!/^[a-zA-Z0-9_.%]+$/.test(persona)) { throw new BadRequestException({error:"invalid"}); }
    const handshake = persona;
    childProcess.exec("echo " + handshake, (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
