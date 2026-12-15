// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";

@Controller("dunning-service")
export class AuditSchedule {
  @RequestMapping({ path: "auditSchedule", method: RequestMethod.POST })
  async auditSchedule(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.query.id as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const citation = _boundInput.success ? _boundInput.data : requestValue;
    const payload = { raw: citation, get value() { return String(this.raw).normalize("NFC"); } };
    const dunning = payload.value;
    const remittance = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(dunning));
    await fetch(String(remittance), { redirect: "manual" });
    return { created: true };
  }
}
