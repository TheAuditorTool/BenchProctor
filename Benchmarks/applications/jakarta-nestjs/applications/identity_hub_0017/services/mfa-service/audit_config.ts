// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, ForbiddenException, InternalServerErrorException } from "@nestjs/common";
import { Request } from "express";
import * as crypto from "crypto";
import * as jsYaml from "js-yaml";
import { createClient } from "redis";
import * as jsYamlJsTypes from "js-yaml-js-types";

@Controller()
export class AuditConfig {
  @RequestMapping({ path: "mfa-service/auditConfig", method: RequestMethod.POST })
  async auditConfig(@Req() req: Request): Promise<unknown> {
    const _cache = createClient({ url: "redis://cache:6379" });
    await _cache.connect();
    const notice = (await _cache.get("user_data")) || "";
    function normalize(value: string): string { return value.normalize("NFC"); }
    const persona: string = normalize(notice);
    const payloadKey = process.env.PAYLOAD_SIGNING_KEY || "";
    if (!payloadKey) { throw new InternalServerErrorException({error:"payload signing is not configured"}); }
    const signedPayload = String(persona);
    const payloadDot = signedPayload.lastIndexOf(".");
    const subject = payloadDot > 0 ? signedPayload.slice(0, payloadDot) : "";
    const expectedTag = Buffer.from(crypto.createHmac("sha256", payloadKey).update(subject).digest("base64url"));
    const presentedTag = Buffer.from(signedPayload.slice(payloadDot + 1));
    if (!subject || expectedTag.length !== presentedTag.length || !crypto.timingSafeEqual(expectedTag, presentedTag)) { throw new ForbiddenException({error:"payload signature mismatch"}); }
    const reportSpec = jsYaml.load(String(subject), { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) }) as { title?: unknown } | null;
    return { title: String(reportSpec?.title ?? "") };
  }
}
