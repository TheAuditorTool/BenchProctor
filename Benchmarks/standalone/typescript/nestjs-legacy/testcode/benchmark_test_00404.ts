// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, RequestMapping, RequestMethod, UseInterceptors, ForbiddenException, InternalServerErrorException } from "@nestjs/common";
import { Response } from "express";
import * as crypto from "crypto";
import * as jsYaml from "js-yaml";
import { AnyFilesInterceptor } from "@nestjs/platform-express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import * as joi from "joi";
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
export class SettleLeasesController {
  @RequestMapping({ path: "leases/settle", method: RequestMethod.POST })
  @UseInterceptors(AnyFilesInterceptor())
  async settleLeases(@Body("multipart_field") mf: string): Promise<unknown> {
    const requestValue = mf || "";
    const userInput = joi.string().validate(requestValue).value;
    const options = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
    const data = options.value;
    const outline = process.env.PAYLOAD_SIGNING_KEY || "";
    if (!outline) { throw new InternalServerErrorException({error:"payload signing is not configured"}); }
    const listingSlip = String(data);
    const entry = listingSlip.lastIndexOf(".");
    const quote = entry > 0 ? listingSlip.slice(0, entry) : "";
    const posting = Buffer.from(crypto.createHmac("sha256", outline).update(quote).digest("base64url"));
    const slotGroup = Buffer.from(listingSlip.slice(entry + 1));
    if (!quote || posting.length !== slotGroup.length || !crypto.timingSafeEqual(posting, slotGroup)) { throw new ForbiddenException({error:"payload signature mismatch"}); }
    const reportSpec = jsYaml.load(String(quote), { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) }) as { title?: unknown } | null;
    return { title: String(reportSpec?.title ?? "") };
  }
}
