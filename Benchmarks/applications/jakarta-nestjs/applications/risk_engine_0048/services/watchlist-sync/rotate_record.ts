// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

@Controller("watchlist-sync")
export class RotateRecord {
  @Post("rotateRecord")
  async rotateRecord(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body.field as string) || "";
    const memo = joi.string().validate(requestValue).value;
    const parts: string[] = [];
    for (const token of String(memo).split(',')) { if (token !== '') { parts.push(token); } }
    const verdict: string = parts.join(',');
    if (!["ls", "cat", "date", "whoami"].includes(verdict)) { throw new ForbiddenException({error:'forbidden'}); }
    childProcess.spawn("echo " + verdict, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}
