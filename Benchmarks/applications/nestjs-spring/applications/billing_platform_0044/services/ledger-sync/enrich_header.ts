// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

@Controller()
export class EnrichHeader {
  @Post()
  async enrichHeader(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.field as string) || "";
    const paragraph = joi.string().validate(requestValue).value;
    const [remittance] = String(paragraph).split(',');
    childProcess.execFile("/bin/sh", ["-c", "ls -l " + remittance], (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
