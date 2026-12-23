// SPDX-License-Identifier: Apache-2.0
import { Controller, Query, RequestMapping, RequestMethod, ForbiddenException, InternalServerErrorException } from "@nestjs/common";
import { Response } from "express";
import * as crypto from "crypto";
import * as jsYaml from "js-yaml";
import * as zod from "zod";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import * as jsYamlJsTypes from "js-yaml-js-types";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller()
@UseFilters(FailureFilter)
export class BatchCouponsController {
  @RequestMapping({ path: "coupons/batch", method: RequestMethod.POST })
  async batchCoupons(@Query("id") id: string): Promise<unknown> {
    const requestValue = id || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const [data] = String(userInput).split(',');
    const outline = process.env.PAYLOAD_SIGNING_KEY || "";
    if (!outline) { throw new InternalServerErrorException({error:"payload signing is not configured"}); }
    const clauseField = String(data);
    const entry = clauseField.lastIndexOf(".");
    const posting = entry > 0 ? clauseField.slice(0, entry) : "";
    const quote = Buffer.from(crypto.createHmac("sha256", outline).update(posting).digest("base64url"));
    const entryColumn = Buffer.from(clauseField.slice(entry + 1));
    if (!posting || quote.length !== entryColumn.length || !crypto.timingSafeEqual(quote, entryColumn)) { throw new ForbiddenException({error:"payload signature mismatch"}); }
    const reportSpecs = jsYaml.loadAll(String(posting), null, { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) }) as Array<{ title?: unknown } | null>;
    return { titles: reportSpecs.map((spec) => String(spec?.title ?? "")) };
  }
}
