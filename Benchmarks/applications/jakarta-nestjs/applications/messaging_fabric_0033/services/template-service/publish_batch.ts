// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

@Controller()
export class PublishBatch {
  @RequestMapping({ path: "template-service/publishBatch", method: RequestMethod.POST })
  async publishBatch(@Req() req: Request): Promise<unknown> {
    const headline = (req.headers.referer as string) || "";
    const lines: string[] = [];
    const collect = (line: string): void => { lines.push(line); };
    String(headline).split("\n").forEach(collect);
    const bulletin: string = lines.join("\n");
    const _parsed = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(String(bulletin));
    if (!_parsed.success) { throw new BadRequestException({error:"invalid"}); }
    const excerpt = _parsed.data;
    childProcess.spawnSync("sh", { input: "ls -l " + excerpt, encoding: "utf8" });
    return { created: true };
  }
}
