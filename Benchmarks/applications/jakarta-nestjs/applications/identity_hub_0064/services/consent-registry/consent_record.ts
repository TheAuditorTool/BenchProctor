// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as nodeSerialize from "node-serialize";
import * as zod from "zod";

@Controller("consent-registry")
export class RecordConsent {
  @Post("recordConsent")
  async recordConsent(@Req() req: Request): Promise<unknown> {
    const requestValue = req.body.identity_payload || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const remark = _boundInput.success ? _boundInput.data : requestValue;
    const _record = JSON.parse(remark);
    nodeSerialize.serialize(_record);
    return { created: true };
  }
}
