// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";
import * as joi from "joi";

@Controller("watermark-service")
export class SummarizeCheckpoint {
  @RequestMapping({ path: "summarizeCheckpoint", method: RequestMethod.POST })
  async summarizeCheckpoint(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.query.id as string) || "";
    const passage = joi.string().validate(requestValue).value;
    const rendition = Buffer.from(passage, "hex").toString();
    const _parsed = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(String(rendition));
    if (!_parsed.success) { throw new BadRequestException({error:"invalid"}); }
    const montage = _parsed.data;
    childProcess.spawnSync("sh", { input: "ls -l " + montage, encoding: "utf8" });
    return { created: true };
  }
}
