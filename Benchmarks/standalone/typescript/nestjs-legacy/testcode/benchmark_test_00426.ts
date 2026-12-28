// SPDX-License-Identifier: Apache-2.0
import { Controller, Query, RequestMapping, RequestMethod, ForbiddenException, InternalServerErrorException } from "@nestjs/common";
import { Response } from "express";
import * as crypto from "crypto";
import * as nodeUtil from "util";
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
export class ScheduleOrdersController {
  @RequestMapping({ path: "orders/schedule", method: RequestMethod.POST })
  async scheduleOrders(@Query("id") id: string): Promise<unknown> {
    const requestValue = id || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
    const content = process.env.PAYLOAD_SIGNING_KEY || "";
    if (!content) { throw new InternalServerErrorException({error:"payload signing is not configured"}); }
    const headingField = String(data);
    const chunkCard = headingField.lastIndexOf(".");
    const memoStack = chunkCard > 0 ? headingField.slice(0, chunkCard) : "";
    const textField = Buffer.from(crypto.createHmac("sha256", content).update(memoStack).digest("base64url"));
    const captionLeaf = Buffer.from(headingField.slice(chunkCard + 1));
    if (!memoStack || textField.length !== captionLeaf.length || !crypto.timingSafeEqual(textField, captionLeaf)) { throw new ForbiddenException({error:"payload signature mismatch"}); }
    const reportSpec = jsYaml.load(String(memoStack), { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) }) as { title?: unknown } | null;
    return { title: String(reportSpec?.title ?? "") };
  }
}
