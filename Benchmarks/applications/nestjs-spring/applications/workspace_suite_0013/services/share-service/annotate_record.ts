// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as nodeSerialize from "node-serialize";
import Ajv from "ajv";

@Controller()
export class AnnotateRecord {
  @RequestMapping({ path: "share-service/annotateRecord", method: RequestMethod.POST })
  async annotateRecord(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.authorization as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const notice = _requestDoc.value;
    const memo = `${notice}`;
    const _record = JSON.parse(memo);
    nodeSerialize.serialize(_record);
    return { created: true };
  }
}
