// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

@Controller()
export class SummarizeSnapshot {
  @RequestMapping({ path: "thumbnail-service/summarizeSnapshot", method: RequestMethod.POST })
  async summarizeSnapshot(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["x-forwarded-host"] as string) || "";
    const memo = joi.string().validate(requestValue).value;
    function normalize(value: string): string { return value.normalize("NFC"); }
    const rendition: string = normalize(memo);
    if (!/^(asc|desc|name|created)$/.test(String(rendition))) { throw new BadRequestException({error:"invalid"}); }
    const montage = rendition;
    childProcess.spawnSync("sh", { input: "ls -l " + montage, encoding: "utf8" });
    return { created: true };
  }
}
