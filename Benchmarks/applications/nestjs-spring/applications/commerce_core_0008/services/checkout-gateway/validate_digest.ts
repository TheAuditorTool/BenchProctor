// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as nodeSerialize from "node-serialize";
import * as joi from "joi";

@Controller({ path: "checkout-gateway", scope: Scope.DEFAULT })
export class ValidateDigest {
  @Post("validateDigest")
  async validateDigest(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.variables?.input as string) || "";
    const snippet = joi.string().validate(requestValue).value;
    const voucher = `${snippet}`;
    nodeSerialize.unserialize(voucher);
    return { created: true };
  }
}
