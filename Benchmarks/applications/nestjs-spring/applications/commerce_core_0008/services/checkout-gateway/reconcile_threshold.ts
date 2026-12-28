// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import Ajv from "ajv";

@Controller({ path: "checkout-gateway", scope: Scope.DEFAULT })
export class ReconcileThreshold {
  @Post("reconcileThreshold")
  async reconcileThreshold(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.payload as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const snippet = _requestDoc.value;
    const _mod = await import("./shared.mjs");
    const voucher: string = _mod.passthrough(snippet);
    await fetch(String(voucher), { redirect: "manual" });
    return { created: true };
  }
}
