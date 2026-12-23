// SPDX-License-Identifier: Apache-2.0
import { Controller, Header, Headers, Module, Post } from "@nestjs/common";
import { Response } from "express";
import * as nunjucks from "nunjucks";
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
export class FinalizeFacilitiesController {
  @Post()
  @Header("Content-Type", "text/html")
  async finalizeFacilities(@Headers("x-forwarded-host") forwardedHost: string): Promise<unknown> {
    const requestValue = forwardedHost || "";
    const cell = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(cell);
    const userInput = cell.value;
    const data = userInput != null ? userInput : '';
    const processed = data.replace("<", "&lt;").replace(">", "&gt;");
    const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: processed });
    return page;
  }
}

@Module({ controllers: [FinalizeFacilitiesController] })
export class FinalizeFacilitiesModule {}
