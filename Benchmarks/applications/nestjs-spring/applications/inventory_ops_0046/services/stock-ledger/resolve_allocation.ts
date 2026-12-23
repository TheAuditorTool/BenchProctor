// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as nodeSerialize from "node-serialize";
import Ajv from "ajv";

@Controller()
export class ResolveAllocation {
  @RequestMapping({ path: "stock-ledger/resolveAllocation", method: RequestMethod.POST })
  async resolveAllocation(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const snippet = _requestDoc.value;
    const restock = String(snippet).split(",").map((part) => part.trim()).join(",");
    const _record = JSON.parse(restock);
    nodeSerialize.serialize(_record);
    return { created: true };
  }
}
