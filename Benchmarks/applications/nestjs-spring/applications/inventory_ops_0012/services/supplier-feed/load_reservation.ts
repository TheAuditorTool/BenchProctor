// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

@Controller()
export class LoadReservation {
  @Post()
  async loadReservation(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.query.id as string) || "";
    const phrase = joi.string().validate(requestValue).value;
    childProcess.execSync("echo " + phrase);
    return { created: true };
  }
}
