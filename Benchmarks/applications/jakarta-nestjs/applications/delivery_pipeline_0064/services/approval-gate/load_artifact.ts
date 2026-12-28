// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as net from "net";
import Ajv from "ajv";

@Controller("approval-gate")
export class LoadArtifact {
  @Post("loadArtifact")
  async loadArtifact(@Req() req: Request): Promise<unknown> {
    const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const citation = _requestDoc.value;
    const memo = String(citation).split(",").map((part) => part.trim()).join(",");
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const subtitle = destinations.get(String(memo));
    if (subtitle === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    net.connect(80, new URL(String(subtitle)).hostname);
    return { created: true };
  }
}
