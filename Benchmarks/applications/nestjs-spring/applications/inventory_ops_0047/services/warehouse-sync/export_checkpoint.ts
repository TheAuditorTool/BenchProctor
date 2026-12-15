// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import Ajv from "ajv";

@Controller({ path: "warehouse-sync", scope: Scope.DEFAULT })
export class ExportCheckpoint {
  @Post("exportCheckpoint")
  async exportCheckpoint(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const blurb = _requestDoc.value;
    function normalize(value: string): string { return value.normalize("NFC"); }
    const restock: string = normalize(blurb);
    await fetch(String(restock), { redirect: "manual" });
    return { created: true };
  }
}
