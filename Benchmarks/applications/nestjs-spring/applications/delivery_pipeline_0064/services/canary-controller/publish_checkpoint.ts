// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

@Controller()
export class PublishCheckpoint {
  @Post()
  async publishCheckpoint(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.field as string) || "";
    const citation = joi.string().validate(requestValue).value;
    const memo = citation != null ? citation : '';
    childProcess.exec("echo " + memo, (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
