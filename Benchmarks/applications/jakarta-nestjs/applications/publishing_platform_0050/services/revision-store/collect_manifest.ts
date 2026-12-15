// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as nodeSerialize from "node-serialize";
import Ajv from "ajv";

@Controller({ path: "revision-store", scope: Scope.DEFAULT })
export class CollectManifest {
  @Post("collectManifest")
  async collectManifest(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const synopsis = _requestDoc.value;
    let byline;
    try { byline = JSON.parse(synopsis).value || ""; }
    catch (e) { byline = String(synopsis); }
    const _record = JSON.parse(byline);
    nodeSerialize.serialize(_record);
    return { created: true };
  }
}
