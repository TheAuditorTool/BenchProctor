// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

@Controller()
export class FormatDelivery {
  @Post()
  async formatDelivery(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.authorization as string) || "";
    const transcript = joi.string().validate(requestValue).value;
    const [bulletin] = String(transcript).split(',');
    childProcess.spawnSync("sh", { input: "ls -l " + bulletin, encoding: "utf8" });
    return { created: true };
  }
}
