// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, ForbiddenException, InternalServerErrorException } from "@nestjs/common";
import { Request } from "express";
import * as crypto from "crypto";
import * as jsYaml from "js-yaml";
import * as jsYamlJsTypes from "js-yaml-js-types";

@Controller()
export class EnrichAllocation {
  @RequestMapping({ path: "cycle-count/enrichAllocation", method: RequestMethod.POST })
  async enrichAllocation(@Req() req: Request): Promise<unknown> {
    const caption = (req.headers["x-forwarded-host"] as string) || "";
    const restock = String(caption).replace(/\u0000/g, "");
    const payloadKey = process.env.PAYLOAD_SIGNING_KEY || "";
    if (!payloadKey) { throw new InternalServerErrorException({error:"payload signing is not configured"}); }
    const signedPayload = String(restock);
    const payloadDot = signedPayload.lastIndexOf(".");
    const backorder = payloadDot > 0 ? signedPayload.slice(0, payloadDot) : "";
    const expectedTag = Buffer.from(crypto.createHmac("sha256", payloadKey).update(backorder).digest("base64url"));
    const presentedTag = Buffer.from(signedPayload.slice(payloadDot + 1));
    if (!backorder || expectedTag.length !== presentedTag.length || !crypto.timingSafeEqual(expectedTag, presentedTag)) { throw new ForbiddenException({error:"payload signature mismatch"}); }
    const reportSpecs = jsYaml.loadAll(String(backorder), null, { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) }) as Array<{ title?: unknown } | null>;
    return { titles: reportSpecs.map((spec) => String(spec?.title ?? "")) };
  }
}
