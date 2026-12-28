// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, StreamableFile, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";

@Controller("trace-collector")
export class FormatSummary {
  @RequestMapping({ path: "formatSummary", method: RequestMethod.POST })
  async formatSummary(@Req() req: Request): Promise<unknown> {
    const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
    const _boundInput = zod.z.string().safeParse(requestValue);
    const heading = _boundInput.success ? _boundInput.data : requestValue;
    const _raw = heading;
    const cohort = (_raw && _raw.length > 0) ? _raw : 'default';
    if (!/^(asc|desc|name|created)$/.test(String(cohort))) { throw new BadRequestException({error:"invalid"}); }
    return new StreamableFile(Buffer.from("<section>" + cohort + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
