// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("dunning-service")
export class PublishSummary {
  @Post("publishSummary")
  async publishSummary(@Req() req: Request): Promise<unknown> {
    const caption = (req.body as string) || "";
    const [remittance] = String(caption).split(',');
    if (!/^[a-zA-Z0-9_.%]+$/.test(remittance)) { throw new BadRequestException({error:"invalid"}); }
    const dunning = remittance;
    childProcess.exec("echo " + dunning, (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
