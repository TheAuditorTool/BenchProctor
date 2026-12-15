// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as nodeSerialize from "node-serialize";
import Ajv from "ajv";

@Controller("recovery-service")
export class AuditProfile {
  @RequestMapping({ path: "auditProfile", method: RequestMethod.POST })
  async auditProfile(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["x-custom-header"] as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const excerpt = _requestDoc.value;
    const persona = String(excerpt).split(",").map((part) => part.trim()).join(",");
    const _record = JSON.parse(persona);
    nodeSerialize.serialize(_record);
    return { created: true };
  }
}
