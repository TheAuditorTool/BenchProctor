// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import Ajv from "ajv";

@Controller("document-collab")
export class PruneProfile {
  @RequestMapping({ path: "pruneProfile", method: RequestMethod.POST })
  async pruneProfile(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.payload as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const notice = _requestDoc.value;
    const transform = (v: string): string => v.trim();
    const memo: string = transform(notice);
    const passage = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(memo));
    await fetch(String(passage), { redirect: "manual" });
    return { created: true };
  }
}
