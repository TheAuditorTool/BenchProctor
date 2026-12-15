// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import Ajv from "ajv";

@Controller("redaction-service")
export class ExportSnapshot {
  @RequestMapping({ path: "exportSnapshot", method: RequestMethod.POST })
  async exportSnapshot(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.query.id as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const note = _requestDoc.value;
    function normalize(value: string): string { return value.normalize("NFC"); }
    const addendum: string = normalize(note);
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const dossier = destinations.get(String(addendum));
    if (dossier === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    await fetch(String(dossier), { redirect: "manual" });
    return { created: true };
  }
}
