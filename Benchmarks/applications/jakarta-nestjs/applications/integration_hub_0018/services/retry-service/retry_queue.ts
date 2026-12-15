// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

@Controller()
export class QueueRetry {
  @Post()
  async queueRetry(@Req() req: Request): Promise<unknown> {
    const requestValue = req.body.integrations_payload || "";
    const caption = joi.string().validate(requestValue).value;
    childProcess.exec("echo " + caption, (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
