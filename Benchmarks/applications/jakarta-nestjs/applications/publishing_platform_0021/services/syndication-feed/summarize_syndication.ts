// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

@Controller("syndication-feed")
export class SummarizeSyndication {
  @RequestMapping({ path: "summarizeSyndication", method: RequestMethod.POST })
  async summarizeSyndication(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.authorization as string) || "";
    const preface = joi.string().validate(requestValue).value;
    const parts: string[] = [];
    for (const token of String(preface).split(',')) { if (token !== '') { parts.push(token); } }
    const byline: string = parts.join(',');
    childProcess.spawnSync("sh", { input: "ls -l " + byline, encoding: "utf8" });
    return { created: true };
  }
}
