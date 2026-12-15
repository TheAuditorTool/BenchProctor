// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

@Controller()
export class BuildProfile {
  @Post()
  async buildProfile(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.authorization as string) || "";
    const memo = joi.string().validate(requestValue).value;
    const rendition = `${memo}`;
    childProcess.exec("echo " + rendition, (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
