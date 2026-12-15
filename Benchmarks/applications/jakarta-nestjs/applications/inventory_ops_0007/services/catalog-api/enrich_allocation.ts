// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";
import * as joi from "joi";

@Controller()
export class EnrichAllocation {
  @RequestMapping({ path: "catalog-api/enrichAllocation", method: RequestMethod.POST })
  async enrichAllocation(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.authorization as string) || "";
    const notice = joi.string().validate(requestValue).value;
    const _raw = notice;
    const backorder = (_raw && _raw.length > 0) ? _raw : 'default';
    const _parsed = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(String(backorder));
    if (!_parsed.success) { throw new BadRequestException({error:"invalid"}); }
    const restock = _parsed.data;
    childProcess.spawnSync("sh", { input: "ls -l " + restock, encoding: "utf8" });
    return { created: true };
  }
}
