// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import Ajv from "ajv";

@Controller("mandate-registry")
export class ReconcileCheckpoint {
  @RequestMapping({ path: "reconcileCheckpoint", method: RequestMethod.POST })
  async reconcileCheckpoint(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const remark = _requestDoc.value;
    const [remittance] = String(remark).split(',');
    const disbursement = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(remittance));
    await fetch(String(disbursement), { redirect: "manual" });
    return { created: true };
  }
}
