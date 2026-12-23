// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import Ajv from "ajv";
import axios from "axios";

@Controller("retention-service")
export class VerifyReceipt {
  @Post("verifyReceipt")
  async verifyReceipt(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const preface = _requestDoc.value;
    class InputCarrier { readonly value: string; constructor(value: unknown) { this.value = String(value ?? ""); } }
    const _carrier = new InputCarrier(preface);
    const gauge: string = _carrier.value;
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const cohort = destinations.get(String(gauge));
    if (cohort === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    await axios.head(String(cohort), { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
