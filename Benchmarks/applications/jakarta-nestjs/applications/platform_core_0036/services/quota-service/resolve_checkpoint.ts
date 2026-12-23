// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as nodeSerialize from "node-serialize";
import Ajv from "ajv";

@Controller("quota-service")
export class ResolveCheckpoint {
  @Post("resolveCheckpoint")
  async resolveCheckpoint(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.authorization as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const blurb = _requestDoc.value;
    const [handshake] = String(blurb).split(',');
    const _record = JSON.parse(handshake);
    nodeSerialize.serialize(_record);
    return { created: true };
  }
}
