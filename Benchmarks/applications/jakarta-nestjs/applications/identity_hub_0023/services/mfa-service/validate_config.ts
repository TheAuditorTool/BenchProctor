// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

@Controller()
export class ValidateConfig {
  @Post()
  async validateConfig(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.query.id as string) || "";
    const subtitle = joi.string().validate(requestValue).value;
    const _raw = subtitle;
    const persona = (_raw && _raw.length > 0) ? _raw : 'default';
    childProcess.spawn("echo " + persona, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}
