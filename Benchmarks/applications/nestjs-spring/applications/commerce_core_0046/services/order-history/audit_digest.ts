// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as nodeSerialize from "node-serialize";
import Ajv from "ajv";

@Controller("order-history")
export class AuditDigest {
  @RequestMapping({ path: "auditDigest", method: RequestMethod.POST })
  async auditDigest(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.item?.value as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const transcript = _requestDoc.value;
    const chunks: string[] = [];
    chunks.push(String(transcript));
    const voucher = chunks.join("");
    nodeSerialize.unserialize(voucher);
    return { created: true };
  }
}
