// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("template-filler")
export class AuditSchedule {
  @Post("auditSchedule")
  async auditSchedule(@Req() req: Request): Promise<unknown> {
    const subtitle = (req.headers.host as string) || "";
    const addendum = `${subtitle}`;
    JSON.parse(addendum);
    return { created: true };
  }
}
