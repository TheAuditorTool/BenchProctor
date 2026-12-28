// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("fx-service")
export class ConvertFx {
  @Post("convertFx")
  async convertFx(@Req() req: Request): Promise<unknown> {
    const tagline = (req.headers.authorization as string) || "";
    const options = Object.assign({ value: "", mode: "plain" }, { value: String(tagline) });
    const disbursement = options.value;
    await fetch("http://reconcile-service:8080/RunReconciliation", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({payments_payload: disbursement})});
    return { created: true };
  }
}
