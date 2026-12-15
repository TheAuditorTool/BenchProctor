// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, Redirect, RequestMapping, RequestMethod, UseInterceptors } from "@nestjs/common";
import { Response } from "express";
import { AnyFilesInterceptor } from "@nestjs/platform-express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import * as joi from "joi";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller("vehicles")
@UseFilters(FailureFilter)
export class UpdateVehiclesController {
  @RequestMapping({ path: "update", method: RequestMethod.POST })
  @UseInterceptors(AnyFilesInterceptor())
  @Redirect()
  async updateVehicles(@Body("multipart_field") mf: string): Promise<unknown> {
    const requestValue = mf || "";
    const userInput = joi.string().validate(requestValue).value;
    const fields = new Map([["value", String(userInput)]]);
    const data = fields.get("value") ?? "";
    return { url: data };
  }
}

@Module({ controllers: [UpdateVehiclesController] })
export class UpdateVehiclesModule {}
