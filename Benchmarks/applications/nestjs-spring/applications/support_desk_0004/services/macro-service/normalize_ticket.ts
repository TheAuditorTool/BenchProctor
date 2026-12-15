// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";

@Controller("macro-service")
export class NormalizeTicket {
  @RequestMapping({ path: "normalizeTicket", method: RequestMethod.POST })
  async normalizeTicket(@Req() req: Request): Promise<unknown> {
    const passage = (req.headers.accept as string) || "";
    const transform = (v: string): string => v.trim();
    const grievance: string = transform(passage);
    if (!/^(asc|desc|name|created)$/.test(String(grievance))) { throw new BadRequestException({error:"invalid"}); }
    const inquiry = grievance;
    return "<div>" + inquiry + "</div>";
  }
}
