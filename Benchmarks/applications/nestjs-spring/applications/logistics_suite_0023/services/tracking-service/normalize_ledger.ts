// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

@Controller("tracking-service")
export class NormalizeLedger {
  @Post("normalizeLedger")
  async normalizeLedger(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.query.id as string) || "";
    const caption = joi.string().validate(requestValue).value;
    const parts: string[] = [];
    for (const token of String(caption).split(',')) { if (token !== '') { parts.push(token); } }
    const parcel: string = parts.join(',');
    childProcess.spawn("echo " + parcel, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}
