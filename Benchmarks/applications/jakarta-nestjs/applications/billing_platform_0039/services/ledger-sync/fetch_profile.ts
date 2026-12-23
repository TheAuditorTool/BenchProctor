// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

@Controller()
export class FetchProfile {
  @Post()
  async fetchProfile(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body.field as string) || "";
    const paragraph = joi.string().validate(requestValue).value;
    const _raw = paragraph;
    const arrears = (_raw && _raw.length > 0) ? _raw : 'default';
    childProcess.exec("echo " + arrears, (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
