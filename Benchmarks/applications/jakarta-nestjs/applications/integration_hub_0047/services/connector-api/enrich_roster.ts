// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("connector-api")
export class EnrichRoster {
  @Post("enrichRoster")
  async enrichRoster(@Req() req: Request): Promise<unknown> {
    const subtitle = (req.body as string) || "";
    const handshake = subtitle != null ? subtitle : '';
    if (!/^[a-zA-Z0-9_.%]+$/.test(handshake)) { throw new BadRequestException({error:"invalid"}); }
    const notice = handshake;
    childProcess.exec("echo " + notice, (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
