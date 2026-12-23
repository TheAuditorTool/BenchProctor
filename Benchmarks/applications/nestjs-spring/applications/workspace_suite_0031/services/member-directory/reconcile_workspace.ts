// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import Ajv from "ajv";

@Controller("member-directory")
export class ReconcileWorkspace {
  @RequestMapping({ path: "reconcileWorkspace", method: RequestMethod.POST })
  async reconcileWorkspace(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const caption = _requestDoc.value;
    const tokens = String(caption).split(',').filter((t) => t.length > 0);
    const synopsis = tokens.join(' ');
    const snippet = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(synopsis));
    await fetch(String(snippet), { redirect: "manual" });
    return { created: true };
  }
}
