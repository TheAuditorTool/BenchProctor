// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as net from "net";
import Ajv from "ajv";

@Controller("approval-gate")
export class RequestApproval {
  @Post("requestApproval")
  async requestApproval(@Req() req: Request): Promise<unknown> {
    const requestValue = req.body.delivery_payload || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const paragraph = _requestDoc.value;
    net.connect(80, new URL(String(paragraph)).hostname);
    return { created: true };
  }
}
