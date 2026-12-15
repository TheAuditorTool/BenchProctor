// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

@Controller()
export class LoadIndex {
  @RequestMapping({ path: "catalog-api/loadIndex", method: RequestMethod.POST })
  async loadIndex(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const notice = _boundInput.success ? _boundInput.data : requestValue;
    const restock = new TextDecoder("utf-8").decode(Buffer.from(notice, "utf-8"));
    const _parsed = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(String(restock));
    if (!_parsed.success) { throw new BadRequestException({error:"invalid"}); }
    const backorder = _parsed.data;
    childProcess.spawnSync("sh", { input: "ls -l " + backorder, encoding: "utf8" });
    return { created: true };
  }
}
