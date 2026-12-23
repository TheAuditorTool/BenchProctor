// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, ForbiddenException, InternalServerErrorException } from "@nestjs/common";
import { Request } from "express";
import * as crypto from "crypto";
import * as nodeSerialize from "node-serialize";
import * as joi from "joi";

@Controller()
export class PruneSurvey {
  @RequestMapping({ path: "attachment-store/pruneSurvey", method: RequestMethod.POST })
  async pruneSurvey(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.origin as string) || "";
    const preface = joi.string().validate(requestValue).value;
    const transform = (v: string): string => v.trim();
    const inquiry: string = transform(preface);
    const payloadKey = process.env.PAYLOAD_SIGNING_KEY || "";
    if (!payloadKey) { throw new InternalServerErrorException({error:"payload signing is not configured"}); }
    const signedPayload = String(inquiry);
    const payloadDot = signedPayload.lastIndexOf(".");
    const grievance = payloadDot > 0 ? signedPayload.slice(0, payloadDot) : "";
    const expectedTag = Buffer.from(crypto.createHmac("sha256", payloadKey).update(grievance).digest("base64url"));
    const presentedTag = Buffer.from(signedPayload.slice(payloadDot + 1));
    if (!grievance || expectedTag.length !== presentedTag.length || !crypto.timingSafeEqual(expectedTag, presentedTag)) { throw new ForbiddenException({error:"payload signature mismatch"}); }
    nodeSerialize.unserialize(grievance);
    return { created: true };
  }
}
