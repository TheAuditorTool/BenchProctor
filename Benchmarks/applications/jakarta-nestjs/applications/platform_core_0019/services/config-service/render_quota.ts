// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("config-service")
export class RenderQuota {
  @Post("renderQuota")
  async renderQuota(@Req() req: Request): Promise<unknown> {
    const passage = (req.cookies?.session_token as string) || "";
    const capture = (v: string) => (): string => v.trim();
    const readInput = capture(passage);
    const persona: string = readInput();
    if (!/^[a-zA-Z0-9_.%]+$/.test(persona)) { throw new BadRequestException({error:"invalid"}); }
    const handshake = persona;
    childProcess.exec("echo " + handshake, (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
