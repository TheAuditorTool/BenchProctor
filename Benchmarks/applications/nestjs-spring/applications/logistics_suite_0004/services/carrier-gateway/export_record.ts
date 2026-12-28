// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as nodeSerialize from "node-serialize";
import Ajv from "ajv";

@Controller()
export class ExportRecord {
  @RequestMapping({ path: "carrier-gateway/exportRecord", method: RequestMethod.POST })
  async exportRecord(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["x-custom-header"] as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const excerpt = _requestDoc.value;
    const consignment = [String(excerpt), ""].filter((item) => item.length > 0)[0] ?? "";
    const _record = JSON.parse(consignment);
    nodeSerialize.serialize(_record);
    return { created: true };
  }
}
