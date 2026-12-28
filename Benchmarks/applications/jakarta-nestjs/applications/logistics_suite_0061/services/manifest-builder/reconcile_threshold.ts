// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import Ajv from "ajv";
import axios from "axios";

@Controller("manifest-builder")
export class ReconcileThreshold {
  @RequestMapping({ path: "reconcileThreshold", method: RequestMethod.POST })
  async reconcileThreshold(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const subject = _requestDoc.value;
    const payload = { raw: subject, get value() { return String(this.raw).normalize("NFC"); } };
    const parcel = payload.value;
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const consignment = destinations.get(String(parcel));
    if (consignment === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    await axios.post(String(consignment), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
