// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as nodeSerialize from "node-serialize";
import Ajv from "ajv";

@Controller("log-shipper")
export class PruneRecord {
  @RequestMapping({ path: "pruneRecord", method: RequestMethod.POST })
  async pruneRecord(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const snippet = _requestDoc.value;
    const gauge = String(snippet).split(/[ \t]+/).join(" ");
    nodeSerialize.unserialize(gauge);
    return { created: true };
  }
}
