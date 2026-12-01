// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

@Controller("partner-registry")
export class ResolveWindow {
  @Post("resolveWindow")
  async resolveWindow(@Req() req: Request): Promise<unknown> {
    const phrase = (req.headers["x-custom-header"] as string) || "";
    const handshake = `${phrase}`;
    const _parsed = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(String(handshake));
    if (!_parsed.success) { throw new BadRequestException({error:"invalid"}); }
    const blurb = _parsed.data;
    childProcess.exec("echo " + blurb, (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
