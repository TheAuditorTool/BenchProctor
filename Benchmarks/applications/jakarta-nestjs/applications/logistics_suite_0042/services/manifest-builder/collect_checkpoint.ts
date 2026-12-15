// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as nodeSerialize from "node-serialize";
import Ajv from "ajv";

@Controller()
export class CollectCheckpoint {
  @Post()
  async collectCheckpoint(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.item?.value as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const blurb = _requestDoc.value;
    let consignment;
    try { consignment = JSON.parse(blurb).value || blurb; }
    catch (e) { consignment = blurb; }
    nodeSerialize.unserialize(consignment);
    return { created: true };
  }
}
