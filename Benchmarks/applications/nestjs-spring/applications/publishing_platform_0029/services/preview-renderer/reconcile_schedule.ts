// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

@Controller("preview-renderer")
export class ReconcileSchedule {
  @Post("reconcileSchedule")
  async reconcileSchedule(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body.field as string) || "";
    const tagline = joi.string().validate(requestValue).value;
    const transform = (v: string): string => v.trim();
    const byline: string = transform(tagline);
    childProcess.exec("echo " + byline, (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
