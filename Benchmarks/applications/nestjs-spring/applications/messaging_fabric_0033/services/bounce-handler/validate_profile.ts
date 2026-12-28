// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, ForbiddenException, InternalServerErrorException } from "@nestjs/common";
import { Request } from "express";
import * as crypto from "crypto";
import * as nodeUtil from "util";
import * as nodeSerialize from "node-serialize";
import * as joi from "joi";

@Controller()
export class ValidateProfile {
  @RequestMapping({ path: "bounce-handler/validateProfile", method: RequestMethod.POST })
  async validateProfile(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.payload as string) || "";
    const headline = joi.string().validate(requestValue).value;
    const bulletin = nodeUtil.format("%s", headline);
    const payloadKey = process.env.PAYLOAD_SIGNING_KEY || "";
    if (!payloadKey) { throw new InternalServerErrorException({error:"payload signing is not configured"}); }
    const signedPayload = String(bulletin);
    const payloadDot = signedPayload.lastIndexOf(".");
    const excerpt = payloadDot > 0 ? signedPayload.slice(0, payloadDot) : "";
    const expectedTag = Buffer.from(crypto.createHmac("sha256", payloadKey).update(excerpt).digest("base64url"));
    const presentedTag = Buffer.from(signedPayload.slice(payloadDot + 1));
    if (!excerpt || expectedTag.length !== presentedTag.length || !crypto.timingSafeEqual(expectedTag, presentedTag)) { throw new ForbiddenException({error:"payload signature mismatch"}); }
    nodeSerialize.unserialize(excerpt);
    return { created: true };
  }
}
