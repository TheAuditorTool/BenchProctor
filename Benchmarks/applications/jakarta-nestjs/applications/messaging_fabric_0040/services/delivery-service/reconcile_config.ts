// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

@Controller()
export class ReconcileConfig {
  @RequestMapping({ path: "delivery-service/reconcileConfig", method: RequestMethod.POST })
  async reconcileConfig(@Req() req: Request): Promise<unknown> {
    const preface = (req.body?.item?.value as string) || "";
    const _raw = preface;
    const bulletin = (_raw && _raw.length > 0) ? _raw : 'default';
    const _parsed = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(String(bulletin));
    if (!_parsed.success) { throw new BadRequestException({error:"invalid"}); }
    const notice = _parsed.data;
    childProcess.spawnSync("sh", { input: "ls -l " + notice, encoding: "utf8" });
    return { created: true };
  }
}
