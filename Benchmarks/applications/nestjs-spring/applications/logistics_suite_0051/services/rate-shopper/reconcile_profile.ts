// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

@Controller()
export class ReconcileProfile {
  @Post()
  async reconcileProfile(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.query.id as string) || "";
    const caption = joi.string().validate(requestValue).value;
    const _raw = caption;
    const consignment = (_raw && _raw.length > 0) ? _raw : 'default';
    childProcess.execSync("echo " + consignment);
    return { created: true };
  }
}
