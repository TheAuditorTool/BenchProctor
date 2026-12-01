// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("subscription-store")
export class EnrichSchedule {
  @Post("enrichSchedule")
  async enrichSchedule(@Req() req: Request): Promise<unknown> {
    const subtitle = (req.body as string) || "";
    if (!/^(asc|desc|name|created)$/.test(String(subtitle))) { throw new BadRequestException({error:"invalid"}); }
    const transcript = subtitle;
    childProcess.exec("echo " + transcript, (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
