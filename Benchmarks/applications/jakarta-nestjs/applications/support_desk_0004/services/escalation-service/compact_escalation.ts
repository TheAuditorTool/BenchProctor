// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, ForbiddenException, InternalServerErrorException } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
import * as crypto from "crypto";
import * as jsYaml from "js-yaml";
import * as jsYamlJsTypes from "js-yaml-js-types";

@Controller()
export class CompactEscalation {
  @RequestMapping({ path: "escalation-service/compactEscalation", method: RequestMethod.POST })
  async compactEscalation(@Req() req: Request): Promise<unknown> {
    const passage = (await shared.mq.receive("app-events"));
    const grievance = (/^([\s\S]*)$/.exec(String(passage)) as RegExpExecArray)[1];
    const payloadKey = process.env.PAYLOAD_SIGNING_KEY || "";
    if (!payloadKey) { throw new InternalServerErrorException({error:"payload signing is not configured"}); }
    const signedPayload = String(grievance);
    const payloadDot = signedPayload.lastIndexOf(".");
    const inquiry = payloadDot > 0 ? signedPayload.slice(0, payloadDot) : "";
    const expectedTag = Buffer.from(crypto.createHmac("sha256", payloadKey).update(inquiry).digest("base64url"));
    const presentedTag = Buffer.from(signedPayload.slice(payloadDot + 1));
    if (!inquiry || expectedTag.length !== presentedTag.length || !crypto.timingSafeEqual(expectedTag, presentedTag)) { throw new ForbiddenException({error:"payload signature mismatch"}); }
    const reportSpecs = jsYaml.loadAll(String(inquiry), null, { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) }) as Array<{ title?: unknown } | null>;
    return { titles: reportSpecs.map((spec) => String(spec?.title ?? "")) };
  }
}
