// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, Query, RequestMapping, RequestMethod, Res, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as nodeUtil from "util";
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

@Controller("warranties")
@UseFilters(FailureFilter)
export class HoldWarrantiesController {
  @RequestMapping({ path: "hold", method: RequestMethod.POST })
  async holdWarranties(@Body("field") field: string, @Query("direction") directionQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = field || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const phrase = String(directionQuery ?? "desc");
    if (!/^(asc|desc|name|created)$/.test(String(phrase))) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-Direction", phrase);
    const data = nodeUtil.format("%s", userInput);
    const contentSlip = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
    process.stderr.write("user action: " + String(contentSlip) + "\n");
    return { created: true };
  }
}

@Module({ controllers: [HoldWarrantiesController] })
export class HoldWarrantiesModule {}
