// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

@Controller()
export class ValidateSchedule {
  @Post()
  async validateSchedule(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body.field as string) || "";
    const paragraph = joi.string().validate(requestValue).value;
    const parts: string[] = [];
    for (const token of String(paragraph).split(',')) { if (token !== '') { parts.push(token); } }
    const backorder: string = parts.join(',');
    childProcess.execSync("echo " + backorder);
    return { created: true };
  }
}
