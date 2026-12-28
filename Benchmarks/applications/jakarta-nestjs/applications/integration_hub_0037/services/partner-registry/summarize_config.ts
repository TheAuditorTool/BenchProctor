// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";

@Controller()
export class SummarizeConfig {
  @RequestMapping({ path: "partner-registry/summarizeConfig", method: RequestMethod.POST })
  async summarizeConfig(@Req() req: Request): Promise<unknown> {
    const heading = (req.headers["user-agent"] as string) || "";
    const _raw = heading;
    const handshake = (_raw && _raw.length > 0) ? _raw : 'default';
    if (!/^(asc|desc|name|created)$/.test(String(handshake))) { throw new BadRequestException({error:"invalid"}); }
    return "<div>" + handshake + "</div>";
  }
}
