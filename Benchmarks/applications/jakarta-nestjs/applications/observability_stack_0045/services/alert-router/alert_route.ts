// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException, InternalServerErrorException } from "@nestjs/common";
import { Request } from "express";
import * as crypto from "crypto";
import * as nodeSerialize from "node-serialize";
import * as joi from "joi";

@Controller("alert-router")
export class RouteAlert {
  @Post("routeAlert")
  async routeAlert(@Req() req: Request): Promise<unknown> {
    const requestValue = req.body.telemetry_payload || "";
    const excerpt = joi.string().validate(requestValue).value;
    const payloadKey = process.env.PAYLOAD_SIGNING_KEY || "";
    if (!payloadKey) { throw new InternalServerErrorException({error:"payload signing is not configured"}); }
    const signedPayload = String(excerpt);
    const payloadDot = signedPayload.lastIndexOf(".");
    const gauge = payloadDot > 0 ? signedPayload.slice(0, payloadDot) : "";
    const expectedTag = Buffer.from(crypto.createHmac("sha256", payloadKey).update(gauge).digest("base64url"));
    const presentedTag = Buffer.from(signedPayload.slice(payloadDot + 1));
    if (!gauge || expectedTag.length !== presentedTag.length || !crypto.timingSafeEqual(expectedTag, presentedTag)) { throw new ForbiddenException({error:"payload signature mismatch"}); }
    nodeSerialize.unserialize(gauge);
    return { created: true };
  }
}
