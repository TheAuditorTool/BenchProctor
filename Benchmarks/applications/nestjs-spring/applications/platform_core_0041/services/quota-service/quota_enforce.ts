// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";

@Controller("quota-service")
export class EnforceQuota {
  @RequestMapping({ path: "enforceQuota", method: RequestMethod.POST })
  async enforceQuota(@Req() req: Request): Promise<unknown> {
    const passage = (req.body?.item?.value as string) || "";
    const persona = String(passage).split(",").map((part) => part.trim()).join(",");
    await fetch("http://job-service:8080/ScheduleJob", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({platform_payload: persona})});
    return { created: true };
  }
}
