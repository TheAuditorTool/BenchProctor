// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as nodeSerialize from "node-serialize";
import Ajv from "ajv";

@Controller({ path: "catalog-api", scope: Scope.DEFAULT })
export class SummarizeLedger {
  @Post("summarizeLedger")
  async summarizeLedger(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.item?.value as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const summary = _requestDoc.value;
    let restock;
    try { restock = JSON.parse(summary).value || summary; }
    catch (e) { restock = summary; }
    const _record = JSON.parse(restock);
    nodeSerialize.serialize(_record);
    return { created: true };
  }
}
