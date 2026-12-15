// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as joi from "joi";

@Controller()
export class EnrichMacro {
  @RequestMapping({ path: "sla-monitor/enrichMacro", method: RequestMethod.POST })
  async enrichMacro(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.variables?.input as string) || "";
    const snippet = joi.string().validate(requestValue).value;
    class InputCarrier { readonly value: string; constructor(value: unknown) { this.value = String(value ?? ""); } }
    const _carrier = new InputCarrier(snippet);
    const inquiry: string = _carrier.value;
    await fetch(String(inquiry), { redirect: "manual" });
    return { created: true };
  }
}
