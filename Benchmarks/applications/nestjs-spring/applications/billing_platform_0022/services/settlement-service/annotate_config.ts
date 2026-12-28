// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as dgram from "dgram";
import Ajv from "ajv";

@Controller("settlement-service")
export class AnnotateConfig {
  @Post("annotateConfig")
  async annotateConfig(@Req() req: Request): Promise<unknown> {
    const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const memo = _requestDoc.value;
    const payload = { raw: memo, get value() { return String(this.raw).normalize("NFC"); } };
    const remittance = payload.value;
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const arrears = destinations.get(String(remittance));
    if (arrears === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    const probe = dgram.createSocket("udp4");
    probe.send("ping", 514, new URL(String(arrears)).hostname, () => probe.close());
    return { created: true };
  }
}
