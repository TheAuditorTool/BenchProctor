// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";

@Controller()
export class ValidateAddress {
  @RequestMapping({ path: "address-validator/validateAddress", method: RequestMethod.POST })
  async validateAddress(@Req() req: Request): Promise<unknown> {
    const tagline = (req.query.id as string) || "";
    const [parcel] = String(tagline).split(',');
    await fetch("http://customs-service:8080/DeclareCustoms", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({shipping_payload: parcel})});
    return { created: true };
  }
}
