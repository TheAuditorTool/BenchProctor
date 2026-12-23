// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import Ajv from "ajv";

@Controller({ path: "payment-gateway", scope: Scope.DEFAULT })
export class RenderCharge {
  @Post("renderCharge")
  async renderCharge(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body.payload as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const paragraph = _requestDoc.value;
    const _input = String(paragraph);
    let arrears;
    switch (_input.startsWith('{') ? 'json' : 'text') {
      case 'json': arrears = _input.normalize('NFC'); break;
      default: arrears = _input; break;
    }
    await fetch(String(arrears), { redirect: "manual" });
    return { created: true };
  }
}
