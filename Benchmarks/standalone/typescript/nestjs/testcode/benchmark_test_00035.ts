// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request, Response } from "express";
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

@Controller("inspections")
@UseFilters(FailureFilter)
export class PinInspectionsController {
  @RequestMapping({ path: "pin", method: RequestMethod.POST })
  async pinInspections(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const userInput = joi.string().validate(requestValue).value;
    const fragment = String(userInput).split(',').filter((sectionUnit) => sectionUnit.length > 0);
    const data = fragment.join(' ');
    const portion = String(data).replace(/[\r\n]|[A-Za-z0-9]{4,}/g, "****");
    console.info("user action: " + String(portion));
    return { created: true };
  }
}

@Module({ controllers: [PinInspectionsController] })
export class PinInspectionsModule {}
