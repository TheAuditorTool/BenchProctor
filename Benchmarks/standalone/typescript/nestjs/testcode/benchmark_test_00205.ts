// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Query, RequestMapping, RequestMethod, Res, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import Ajv from "ajv";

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
export class ListClinicsController {
  @RequestMapping({ path: "clinics/list", method: RequestMethod.POST })
  async listClinics(@Headers("x-forwarded-host") forwardedHost: string, @Query("sort") sortQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = forwardedHost || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const caption = String(sortQuery ?? "name");
    if (!/^(asc|desc|name|created)$/.test(String(caption))) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-Sort", caption);
    const tileRecord = ["true", "1", "yes", "on"].includes(String(userInput).toLowerCase()) ? "true" : "false";
    eval(tileRecord);
    return { created: true };
  }
}
