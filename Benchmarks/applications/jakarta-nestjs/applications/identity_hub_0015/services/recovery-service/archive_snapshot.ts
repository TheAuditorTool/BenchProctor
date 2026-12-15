// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import Ajv from "ajv";

@Controller("recovery-service")
export class ArchiveSnapshot {
  @RequestMapping({ path: "archiveSnapshot", method: RequestMethod.POST })
  async archiveSnapshot(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const citation = _requestDoc.value;
    const options = Object.assign({ value: "", mode: "plain" }, { value: String(citation) });
    const persona = options.value;
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const preface = destinations.get(String(persona));
    if (preface === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    await fetch(String(preface), { redirect: "manual" });
    return { created: true };
  }
}
