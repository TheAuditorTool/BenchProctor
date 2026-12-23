// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as nodeSerialize from "node-serialize";
import Ajv from "ajv";

@Controller("mandate-registry")
export class FormatDispute {
  @RequestMapping({ path: "formatDispute", method: RequestMethod.POST })
  async formatDispute(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.authorization as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const remark = _requestDoc.value;
    const remittance = String(remark).split(/[ \t]+/).join(" ");
    nodeSerialize.unserialize(remittance);
    return { created: true };
  }
}
