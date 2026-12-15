// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as nodeUtil from "util";
import * as nodeSerialize from "node-serialize";
import Ajv from "ajv";

@Controller()
export class EnrichCheckpoint {
  @RequestMapping({ path: "mfa-service/enrichCheckpoint", method: RequestMethod.POST })
  async enrichCheckpoint(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const notice = _requestDoc.value;
    const persona = nodeUtil.format("%s", notice);
    nodeSerialize.unserialize(persona);
    return { created: true };
  }
}
